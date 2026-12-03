"""Load products from a CSV file: one row per variant (a size and colour of a product).

    python manage.py import_products products.csv            checks the file and writes NOTHING
    python manage.py import_products products.csv --apply    checks it, then writes it

Columns (the first line of the file names them):
    product_name   required   the product, repeated on each of its variant rows
    category       required   created if it does not exist
    sku            required   unique per variant, across the file and the shop
    price_ghs      required   the retail price in cedis, for example 65 or 65.50
    stock          optional   units on hand now (blank means 0); counted ONCE per SKU
    size, colour   optional
    slug           optional   the product's web address; made from the name if blank

Safe to run again: products and variants are matched by slug and SKU, a changed price is updated,
and stock is only ever received once per SKU, so a second run never adds stock twice. If any row
has a problem, nothing is written. Save an Excel sheet as "CSV UTF-8" first. This makes no photos.
"""

import csv
import io
from dataclasses import dataclass
from decimal import Decimal, InvalidOperation

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils.text import slugify

from apps.catalog.models import Category, PriceTier, Product, Variant
from apps.inventory import services as inventory

REQUIRED = ("product_name", "category", "sku", "price_ghs")
ALIASES = {
    "name": "product_name",
    "product": "product_name",
    "price": "price_ghs",
    "quantity": "stock",
    "qty": "stock",
    "color": "colour",
}
MAX_PROBLEMS_SHOWN = 40


@dataclass(frozen=True)
class Row:
    line: int
    product_name: str
    slug: str
    category: str
    sku: str
    size: str
    colour: str
    price_pesewas: int
    stock: int


def _price(text: str) -> int:
    cleaned = text.strip()
    for prefix in ("GH₵", "GHS", "GHC"):
        cleaned = cleaned.removeprefix(prefix).strip()
    try:
        value = Decimal(cleaned)
    except InvalidOperation:
        raise ValueError("price is not a number") from None
    exponent = value.as_tuple().exponent
    if not value.is_finite() or value <= 0 or not isinstance(exponent, int) or exponent < -2:
        raise ValueError("price must be above 0 with at most two decimals")
    return int(value * 100)


def _stock(text: str) -> int:
    if not text.strip():
        return 0
    try:
        value = int(text.strip())
    except ValueError:
        raise ValueError("stock must be a whole number") from None
    if value < 0:
        raise ValueError("stock cannot be negative")
    return value


def parse(text: str) -> tuple[list[Row], list[str]]:
    """Read the file's text. Returns the good rows and a list of problems (no database needed)."""
    text = text.lstrip("\ufeff")
    first_line = text.split("\n", 1)[0]
    delimiter = ";" if first_line.count(";") > first_line.count(",") else ","
    reader = csv.DictReader(io.StringIO(text), delimiter=delimiter)
    names = {}
    for original in reader.fieldnames or []:
        key = (original or "").strip().lower().replace(" ", "_")
        names[original] = ALIASES.get(key, key)
    missing = [column for column in REQUIRED if column not in names.values()]
    if missing:
        return [], [f"the file has no column named {', '.join(missing)}"]

    rows: list[Row] = []
    problems: list[str] = []
    seen_skus: dict[str, int] = {}
    products: dict[str, tuple[str, str]] = {}
    for record in reader:
        line = reader.line_num
        values = {names[k]: (v or "").strip() for k, v in record.items() if k in names}
        if not any(values.values()):
            continue
        before = len(problems)
        for column in REQUIRED:
            if not values.get(column):
                problems.append(f"line {line}: {column} is empty")
        price = stock = 0
        if values.get("price_ghs"):
            try:
                price = _price(values["price_ghs"])
            except ValueError as error:
                problems.append(f"line {line}: {error}")
        try:
            stock = _stock(values.get("stock", ""))
        except ValueError as error:
            problems.append(f"line {line}: {error}")
        sku = values.get("sku", "")
        if sku:
            earlier = seen_skus.setdefault(sku.lower(), line)
            if earlier != line:
                problems.append(f"line {line}: sku {sku} is already used on line {earlier}")
        slug = slugify(values.get("slug") or values.get("product_name", ""))
        if not slug and values.get("product_name"):
            problems.append(f"line {line}: product_name has no usable letters or digits")
        pair = (values.get("product_name", ""), values.get("category", ""))
        if slug and products.setdefault(slug, pair) != pair:
            problems.append(f"line {line}: product {slug} has a different name or category above")
        if len(problems) == before:
            rows.append(
                Row(
                    line=line,
                    product_name=pair[0],
                    slug=slug,
                    category=pair[1],
                    sku=sku,
                    size=values.get("size", ""),
                    colour=values.get("colour", ""),
                    price_pesewas=price,
                    stock=stock,
                )
            )
    if not rows and not problems:
        problems.append("the file has no product rows")
    return rows, problems


def check_database(rows: list[Row]) -> list[str]:
    """Read-only: a SKU that already belongs to a different product is a problem."""
    problems = []
    existing = Variant.objects.filter(sku__in=[row.sku for row in rows]).select_related("product")
    owners = {variant.sku: variant.product.slug for variant in existing}
    for row in rows:
        if row.sku in owners and owners[row.sku] != row.slug:
            problems.append(f"line {row.line}: sku {row.sku} already belongs to {owners[row.sku]}")
    return problems


def apply_rows(rows: list[Row]) -> dict[str, int]:
    made = {"categories": 0, "products": 0, "variants": 0}
    categories: dict[str, Category] = {}
    for row in rows:
        category_slug = slugify(row.category)
        if category_slug not in categories:
            category, new = Category.objects.get_or_create(
                slug=category_slug, defaults={"name": row.category}
            )
            categories[category_slug] = category
            made["categories"] += new
        product, new = Product.objects.get_or_create(
            slug=row.slug,
            defaults={"name": row.product_name, "category": categories[category_slug]},
        )
        made["products"] += new
        variant, new = Variant.objects.get_or_create(
            sku=row.sku,
            defaults={
                "product": product,
                "size": row.size,
                "colour": row.colour,
                "is_active": True,
            },
        )
        made["variants"] += new
        PriceTier.objects.update_or_create(
            variant=variant, tier="retail", defaults={"price_pesewas": row.price_pesewas}
        )
        if row.stock:
            key = f"import-initial-{row.sku}"
            inventory.receive_stock(variant.pk, row.stock, idempotency_key=key)
    return made


class Command(BaseCommand):
    help = "Load products from a CSV file. Without --apply it only checks the file."

    def add_arguments(self, parser):
        parser.add_argument("path", help="the CSV file (UTF-8)")
        parser.add_argument("--apply", action="store_true", help="write the products")

    def handle(self, *args, **options):
        try:
            with open(options["path"], encoding="utf-8-sig", newline="") as handle:
                text = handle.read()
        except OSError as error:
            raise CommandError(f"cannot read {options['path']}: {error.strerror}") from error
        rows, problems = parse(text)
        if not problems:
            problems = check_database(rows)
        if problems:
            for problem in problems[:MAX_PROBLEMS_SHOWN]:
                self.stderr.write(problem)
            more = len(problems) - MAX_PROBLEMS_SHOWN
            if more > 0:
                self.stderr.write(f"... and {more} more")
            raise CommandError(f"{len(problems)} problem(s) found. Nothing was written.")
        products = len({row.slug for row in rows})
        if not options["apply"]:
            self.stdout.write(
                f"File is fine: {products} products, {len(rows)} variants. "
                "Nothing written. Run again with --apply to write them."
            )
            return
        with transaction.atomic():
            made = apply_rows(rows)
        self.stdout.write(
            f"Done. New: {made['categories']} categories, {made['products']} products, "
            f"{made['variants']} variants. Prices set on {len(rows)} variants. "
            "Stock is received once per SKU, so running this again adds none."
        )

import pytest
from django.core.management import call_command
from django.core.management.base import CommandError

from apps.catalog.management.commands.import_products import parse
from apps.catalog.models import Category, PriceTier, Product, Variant

HEADER = "product_name,category,sku,size,colour,price_ghs,stock\n"
GOOD = (
    HEADER
    + "Classic white tee,Clothes,TEE-S,S,White,65,12\n"
    + "Classic white tee,Clothes,TEE-M,M,White,65.50,0\n"
    + "Baseball cap,Accessories,CAP-NAVY,,Navy,45,20\n"
)


def test_a_good_file_is_read():
    rows, problems = parse(GOOD)
    assert problems == [] and len(rows) == 3
    assert rows[0].slug == "classic-white-tee" and rows[0].price_pesewas == 6500
    assert rows[1].price_pesewas == 6550 and rows[1].stock == 0
    assert rows[2].size == "" and rows[2].colour == "Navy"


def test_a_byte_order_mark_semicolons_and_other_column_names_are_accepted():
    text = "\ufeffName;Category;SKU;Price;Qty\nShirt;Clothes;SH-1;120;5\n"
    rows, problems = parse(text)
    assert problems == [] and rows[0].product_name == "Shirt" and rows[0].stock == 5


def test_a_cedi_sign_on_the_price_is_allowed():
    rows, problems = parse(HEADER + "Cap,Accessories,C1,,,GH₵ 45.00,3\n")
    assert problems == [] and rows[0].price_pesewas == 4500


def test_a_missing_column_is_one_clear_problem():
    rows, problems = parse("product_name,category,price_ghs\nCap,Accessories,45\n")
    assert rows == [] and problems == ["the file has no column named sku"]


@pytest.mark.parametrize(
    "line",
    [
        "Cap,Accessories,C1,,,abc,3",
        "Cap,Accessories,C1,,,-5,3",
        "Cap,Accessories,C1,,,0,3",
        "Cap,Accessories,C1,,,45.999,3",
        "Cap,Accessories,C1,,,45,-1",
        "Cap,Accessories,C1,,,45,two",
        ",Accessories,C1,,,45,3",
        "Cap,,C1,,,45,3",
        "Cap,Accessories,,,,45,3",
    ],
)
def test_a_bad_row_is_reported_with_its_line(line):
    rows, problems = parse(HEADER + line + "\n")
    assert rows == [] and problems and problems[0].startswith("line 2:")


def test_a_repeated_sku_and_a_product_with_two_categories_are_refused():
    text = HEADER + "Cap,Accessories,C1,,,45,3\nCap,Accessories,c1,,,45,3\n"
    assert any("already used on line 2" in p for p in parse(text)[1])
    text = HEADER + "Cap,Accessories,C1,,,45,3\nCap,Shoes,C2,,,45,3\n"
    assert any("different name or category" in p for p in parse(text)[1])


def test_blank_lines_are_skipped_and_an_empty_file_is_a_problem():
    assert parse(GOOD + "\n,,,,,,\n")[1] == []
    assert parse(HEADER)[1] == ["the file has no product rows"]


@pytest.fixture
def csv_file(tmp_path):
    def make(text, name="products.csv"):
        path = tmp_path / name
        path.write_text(text, encoding="utf-8")
        return str(path)

    return make


@pytest.mark.django_db
def test_without_apply_nothing_is_written(csv_file):
    call_command("import_products", csv_file(GOOD))
    assert Product.objects.count() == 0 and Variant.objects.count() == 0


@pytest.mark.django_db
def test_apply_creates_the_products_variants_and_prices(csv_file):
    call_command("import_products", csv_file(GOOD), "--apply")
    assert Category.objects.count() == 2 and Product.objects.count() == 2
    assert Variant.objects.count() == 3
    assert PriceTier.objects.get(variant__sku="TEE-M", tier="retail").price_pesewas == 6550


@pytest.mark.django_db
def test_running_it_again_changes_a_price_but_adds_nothing_else(csv_file):
    call_command("import_products", csv_file(GOOD), "--apply")
    changed = GOOD.replace("TEE-S,S,White,65,12", "TEE-S,S,White,70,12")
    call_command("import_products", csv_file(changed, "second.csv"), "--apply")
    assert Product.objects.count() == 2 and Variant.objects.count() == 3
    assert PriceTier.objects.get(variant__sku="TEE-S", tier="retail").price_pesewas == 7000


@pytest.mark.django_db
def test_one_bad_row_means_nothing_is_written(csv_file):
    bad = GOOD + "Hat,Accessories,HAT-1,,,abc,1\n"
    with pytest.raises(CommandError):
        call_command("import_products", csv_file(bad), "--apply")
    assert Product.objects.count() == 0


@pytest.mark.django_db
def test_a_sku_that_belongs_to_another_product_is_refused(csv_file):
    call_command("import_products", csv_file(GOOD), "--apply")
    clash = HEADER + "Other shirt,Clothes,TEE-S,S,Red,50,1\n"
    with pytest.raises(CommandError):
        call_command("import_products", csv_file(clash, "clash.csv"), "--apply")


def test_a_missing_file_is_a_clear_error():
    with pytest.raises(CommandError):
        call_command("import_products", "no-such-file.csv")

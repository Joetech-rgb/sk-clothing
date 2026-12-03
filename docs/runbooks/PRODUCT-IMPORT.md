# Loading the client's products

One row per variant (a size and colour of a product). The template is docs/import/products-template.csv.

| Column | Needed | Meaning |
|---|---|---|
| product_name | yes | The product. Repeat it on each of its variant rows. |
| category | yes | Created if it does not exist. |
| sku | yes | Unique per variant, in the file and in the shop. |
| price_ghs | yes | Retail price in cedis, for example 65 or 65.50. |
| stock | no | Units on hand now. Blank means 0. Counted once per SKU. |
| size, colour | no | Leave blank when there is none. |
| slug | no | The product's web address. Made from the name if blank. |

## Steps
1. The client sends a spreadsheet. Put it into the template's columns. In Excel: File, Save As,
   "CSV UTF-8 (Comma delimited)". Semicolon-separated files are also read.
2. Check it. This writes nothing:
       python manage.py import_products products.csv
   Fix every problem it lists (each names its line) and run it again until it says "File is fine".
3. Load it:
       python manage.py import_products products.csv --apply
4. Open the admin and look at three products.

## Rules
- If any row has a problem, nothing is written.
- Running it again updates changed prices and adds no stock: stock is received once per SKU.
  Later stock changes go through receiving or a stocktake, not this file.
- A SKU that already belongs to another product is refused.
- Photos are not part of this file. They go through the photo pipeline.
- On the server: `docker compose exec web python manage.py import_products /path/products.csv`.

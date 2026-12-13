import Link from "next/link";
import { ProductCard, ProductGrid } from "@sk/ui";
import { Logo } from "../components/Logo";
import { listCategories, listProducts } from "../lib/api/endpoints";
import { serverOptions } from "../lib/api/server";
import { productsHref } from "../lib/catalog/browse";
import { toProductCard } from "../lib/catalog/view-models";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center rounded-control px-5 text-base font-semibold";

export default async function HomePage() {
  const [categories, fresh] = await Promise.all([
    listCategories(serverOptions),
    listProducts({ sort: "newest", limit: 8 }, serverOptions),
  ]);
  const topCategories = categories.ok ? categories.data.filter((c) => c.parent_id === null) : [];
  const newest = fresh.ok ? fresh.data.results : [];

  return (
    <div className="flex flex-col gap-10">
      <section className="overflow-hidden rounded-card bg-gradient-to-b from-sky/15 to-surface p-6 md:p-12">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="flex justify-center">
            <div className="relative flex items-center justify-center">
              <div
                className="absolute h-64 w-64 rounded-full bg-sky/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <Logo size="lg" stacked />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
              <span className="md:hidden">African luxury, elevated.</span>
              <span className="hidden md:inline">Luxury, curated for you</span>
            </h1>
            <p className="text-ink-muted">
              Experience the art of African craftsmanship, elevated for global style. S.K Clothing is
              your destination for exclusive apparel and refined accessories.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className={`${buttonBase} bg-sky text-on-sky hover:bg-sky-hover`}>
                Get Started (Browse as Guest)
              </Link>
              <Link
                href="/login"
                className={`${buttonBase} border-2 border-accent text-ink hover:bg-surface-muted`}
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {topCategories.length > 0 && (
        <section aria-labelledby="shop-by-category" className="flex flex-col gap-3">
          <h2 id="shop-by-category" className="font-display text-2xl font-semibold">
            Shop by category
          </h2>
          <ul className="flex gap-5 overflow-x-auto pb-2">
            {topCategories.map((category) => (
              <li key={category.id} className="shrink-0">
                <Link
                  href={productsHref({ category: category.slug })}
                  className="flex w-20 flex-col items-center gap-2 text-center text-sm text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted font-display text-2xl font-semibold"
                  >
                    {category.name.charAt(0).toUpperCase()}
                  </span>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {newest.length > 0 && (
        <section aria-labelledby="new-arrivals" className="flex flex-col gap-3">
          <h2 id="new-arrivals" className="font-display text-2xl font-semibold">
            New arrivals
          </h2>
          <ProductGrid>
            {newest.map((item) => (
              <ProductCard key={item.id} {...toProductCard(item)} linkAs={Link} />
            ))}
          </ProductGrid>
          <Link
            href={productsHref({ sort: "newest" })}
            className="inline-flex min-h-11 items-center self-start rounded-control border border-line px-4 text-ink hover:bg-surface-muted"
          >
            See all products
          </Link>
        </section>
      )}
    </div>
  );
}

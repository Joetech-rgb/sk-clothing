import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGallery } from "../../../components/ProductGallery";
import { ProductPurchase } from "../../../components/ProductPurchase";
import { getProduct } from "../../../lib/api/endpoints";
import { describeError } from "../../../lib/api/errors";
import { serverOptions } from "../../../lib/api/server";
import {
  defaultVariantId,
  tiersByVariant,
  toVariantOptions,
} from "../../../lib/catalog/view-models";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProduct(slug, serverOptions);
  return { title: result.ok ? result.data.name : "Product" };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const result = await getProduct(slug, serverOptions);

  if (!result.ok) {
    if (result.error.status === 404) notFound();
    return (
      <p role="alert" className="text-danger">
        {describeError(result.error)}
      </p>
    );
  }

  const product = result.data;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <ProductGallery
        images={product.images.map((image) => ({ url: image.url, alt: image.alt_text }))}
        name={product.name}
      />

      <div className="flex flex-col gap-4">
        <h1 className="font-display text-3xl font-semibold text-ink">{product.name}</h1>
        {product.price_from && (
          <p className="text-ink">
            <span className="text-sm text-ink-muted">From </span>
            <span className="text-xl font-semibold tabular-nums">{product.price_from.display}</span>
          </p>
        )}
        {product.description && (
          <p className="whitespace-pre-line text-ink-muted">{product.description}</p>
        )}
        <ProductPurchase
          productSlug={product.slug}
          variants={toVariantOptions(product)}
          tiersByVariant={tiersByVariant(product)}
          initialVariantId={defaultVariantId(product)}
        />
      </div>
    </div>
  );
}

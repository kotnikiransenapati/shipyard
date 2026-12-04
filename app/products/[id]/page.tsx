import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProduct, products } from "../../data/products";
import ReviewsLoader from "./ReviewsLoader";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "The requested ShipYard product could not be found.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

// Pre-build one page per product at build time
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default function ProductPage({
  params,
}: ProductPageProps) {
  return (
    <Suspense
      fallback={<main className="container">Loading product details…</main>}
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  // notFound() stops rendering and shows the 404 page
  if (!product) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/" className="back-link">
        ← Back to catalog
      </Link>
      <Image
        src={product.image}
        alt={product.name}
        width={720}
        height={540}
        sizes="(max-width: 760px) 100vw, 720px"
        className="detail-image"
      />
      <h1>{product.name}</h1>
      <p className="price">${product.price}</p>
      <p className="category">{product.category}</p>
      <p>{product.description}</p>
      <p>{product.inStock ? "In stock" : "Out of stock"}</p>
      <ReviewsLoader productName={product.name} />
    </main>
  );
}
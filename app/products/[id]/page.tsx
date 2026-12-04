import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

// Pre-build one page per product at build time
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  // notFound() stops rendering and shows the 404 page
  if (!product) {
    notFound();
  }

  return (
    <main className="container">
      <a href="/">← Back to catalog</a>
      <div className="card-emoji">{product.emoji}</div>
      <h1>{product.name}</h1>
      <p className="price">${product.price}</p>
      <p className="category">{product.category}</p>
      <p>{product.description}</p>
      <p>{product.inStock ? "In stock" : "Out of stock"}</p>
    </main>
  );
}
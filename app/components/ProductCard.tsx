import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-emoji">{product.emoji}</div>
      <h2>{product.name}</h2>
      <p className="price">${product.price}</p>
      <p className="category">{product.category}</p>
    </Link>
  );
}
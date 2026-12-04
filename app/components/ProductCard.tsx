import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-image">
        <Image
          src={product.image}
          alt={product.name}
          width={480}
          height={360}
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
          className="product-image"
        />
      </div>
      <h2>{product.name}</h2>
      <p className="price">${product.price}</p>
      <p className="category">{product.category}</p>
    </Link>
  );
}
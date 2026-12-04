import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "ShipYard | Product Catalog",
  description: "Browse the ShipYard product catalog.",
};

export default function Home() {
  return (
    <main className="container">
      <h1>ShipYard</h1>
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <h1>Product not found</h1>
      <p>That product doesn't exist or may have been removed.</p>
      <Link href="/">Browse the catalog</Link>
    </main>
  );
}
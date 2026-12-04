"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const ProductReviews = dynamic(() => import("./ProductReviews"), {
  loading: () => <p role="status">Loading customer reviews…</p>,
});

export default function ReviewsLoader({
  productName,
}: {
  productName: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="reviews-section">
      {isOpen ? (
        <ProductReviews productName={productName} />
      ) : (
        <button
          type="button"
          className="reviews-trigger"
          onClick={() => setIsOpen(true)}
        >
          Read customer reviews
        </button>
      )}
    </section>
  );
}

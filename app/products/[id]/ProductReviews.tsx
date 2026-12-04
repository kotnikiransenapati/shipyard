"use client";

const reviews = [
  "Sample review: comfortable, lightweight, and supportive on long walks.",
  "Sample review: the materials feel sturdy and well finished.",
  "Sample review: a practical product that is easy to use every day.",
];

export default function ProductReviews({
  productName,
}: {
  productName: string;
}) {
  return (
    <div>
      <h2>Customer reviews for {productName}</h2>
      <ul className="reviews-list">
        {reviews.map((review) => (
          <li className="review" key={review}>
            {review}
          </li>
        ))}
      </ul>
    </div>
  );
}

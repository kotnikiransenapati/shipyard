export type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
    emoji: string;
    image: string;
    inStock: boolean;

}
export const products: Product[] =[
    {
    id: "wave-runner",
    name: "Wave Runner Sneakers",
    price: 129,
    category: "Footwear",
    description: "Lightweight running shoes with a grippy sole.",
    emoji: "👟",
    image: "/products/wave-runner.svg",
    inStock: true,
  },
  {
    id: "trail-pack",
    name: "Trail Pack 30L",
    price: 89,
    category: "Bags",
    description: "Water-resistant daypack with laptop sleeve.",
    emoji: "🎒",
    image: "/products/trail-pack.svg",
    inStock: true,
  },
  {
    id: "summit-bottle",
    name: "Summit Water Bottle",
    price: 24,
    category: "Accessories",
    description: "Insulated steel bottle that keeps drinks cold for 24 hours.",
    emoji: "🧴",
    image: "/products/summit-bottle.svg",
    inStock: false,
  },
  {
    id: "field-jacket",
    name: "Field Jacket",
    price: 175,
    category: "Apparel",
    description: "Windproof jacket with a removable liner.",
    emoji: "🧥",
    image: "/products/field-jacket.svg",
    inStock: true,
  },
  {
    id: "pulse-watch",
    name: "Pulse Smartwatch",
    price: 199,
    category: "Electronics",
    description: "Heart-rate tracking and a week-long battery.",
    emoji: "⌚",
    image: "/products/pulse-watch.svg",
    inStock: true,
  },
  {
    id: "canvas-cap",
    name: "Canvas Cap",
    price: 29,
    category: "Apparel",
    description: "Six-panel cap with an adjustable strap.",
    emoji: "🧢",
    image: "/products/canvas-cap.svg",
    inStock: true,
  },
  {
    id: "desk-lamp",
    name: "Arc Desk Lamp",
    price: 65,
    category: "Home",
    description: "Dimmable LED lamp with a weighted base.",
    emoji: "💡",
    image: "/products/desk-lamp.svg",
    inStock: false,
  },
]
export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
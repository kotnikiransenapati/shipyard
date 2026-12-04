export type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
    emoji: string;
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
    inStock: true,
  },
  {
    id: "trail-pack",
    name: "Trail Pack 30L",
    price: 89,
    category: "Bags",
    description: "Water-resistant daypack with laptop sleeve.",
    emoji: "🎒",
    inStock: true,
  },
  {
    id: "summit-bottle",
    name: "Summit Water Bottle",
    price: 24,
    category: "Accessories",
    description: "Insulated steel bottle that keeps drinks cold for 24 hours.",
    emoji: "🧴",
    inStock: false,
  },
  {
    id: "field-jacket",
    name: "Field Jacket",
    price: 175,
    category: "Apparel",
    description: "Windproof jacket with a removable liner.",
    emoji: "🧥",
    inStock: true,
  },
  {
    id: "pulse-watch",
    name: "Pulse Smartwatch",
    price: 199,
    category: "Electronics",
    description: "Heart-rate tracking and a week-long battery.",
    emoji: "⌚",
    inStock: true,
  },
  {
    id: "canvas-cap",
    name: "Canvas Cap",
    price: 29,
    category: "Apparel",
    description: "Six-panel cap with an adjustable strap.",
    emoji: "🧢",
    inStock: true,
  },
  {
    id: "desk-lamp",
    name: "Arc Desk Lamp",
    price: 65,
    category: "Home",
    description: "Dimmable LED lamp with a weighted base.",
    emoji: "💡",
    inStock: false,
  },
]
export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
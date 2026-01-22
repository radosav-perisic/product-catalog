// lib/products.ts
import { Product } from "@/types/product"

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 129,
    image: "/products/headphones.jpg",
    description: "High-quality wireless headphones with noise cancellation."
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    price: 99,
    image: "/products/keyboard.jpg",
    description: "Mechanical keyboard with tactile switches."
  },
  {
    id: "3",
    name: "Gaming Mouse",
    price: 59,
    image: "/products/mouse.jpg",
    description: "Ergonomic gaming mouse with adjustable DPI."
  }
]

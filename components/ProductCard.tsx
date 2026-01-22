import { Product } from "@/types/product";

type ProductCardProps = {
    product: Product;
}

export default function ProductCard({product}: ProductCardProps) {
return (
  <div className="border rounded p-4">
    <div className="h-40 bg-gray-200 mb-3" />
    <h2 className="font-semibold">{product.name}</h2>
    <p className="text-gray-600">${product.price}</p>
  </div>
);
}
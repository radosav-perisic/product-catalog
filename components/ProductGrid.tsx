import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

type ProductGridProps = {
    products: Product[];
}


export default function ProductGrid({products}: ProductGridProps) {
return (
    <ul>
        {products.map(product => (
<li key={product.id}><ProductCard product={product}/></li>
        ))}
    </ul>
)
}
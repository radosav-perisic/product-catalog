import { products } from "@/lib/products"
import ProductGrid from "@/components/ProductGrid"

export default async function HomePage() {
  // Server Component fetch
 

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Product Catalog
      </h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        
        
        <ProductGrid products={products}/>
      </ul>
    </main>
  )
}
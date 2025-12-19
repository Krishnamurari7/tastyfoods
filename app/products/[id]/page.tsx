import ProductDetailClient from "@/components/ProductDetailClient";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return products.map((product) => ({ id: product.id.toString() }));
}

// Update: Component ko 'async' banayein aur params ka type Promise karein
export default async function ProductDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  // Params ko await karein (Next.js 15 requirement)
  const resolvedParams = await params;
  const productId = Number(resolvedParams.id);
  
  const product = products.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50 dark:bg-gray-900">
      <ProductDetailClient product={product} />

      {relatedProducts.length > 0 && (
        <section className="bg-white dark:bg-gray-800 py-16 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
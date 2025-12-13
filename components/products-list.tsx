import ProductCard from "@/components/product-card";
import ProductCardSkeleton from "@/components/product-card-skeleton";
import { Product } from "@/types/products";
import { useFetch } from "@/hooks/useFetch";

export default function ProductsList({ category }: { category?: string }) {
  const url = category
    ? `https://fakestoreapi.com/products/category/${category}`
    : "https://fakestoreapi.com/products";

  const { data: products, loading, error } = useFetch<Product[]>(url);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 20 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="text-red-600">Error al cargar productos</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products?.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

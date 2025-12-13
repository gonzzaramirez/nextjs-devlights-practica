import ProductList from "@/components/products-list";

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Productos</h1>

      <ProductList />
    </div>
  );
}

export default function ProductCardSkeleton() {
  return (
    <div className="bg-gray-100 rounded-lg shadow-md overflow-hidden animate-pulse">
      <div className="relative w-full h-48 bg-gray-300" />

      <div className="p-4 space-y-3">
        <div className="h-3 w-24 bg-gray-300 rounded" />

        <div className="h-5 w-full bg-gray-300 rounded" />
        <div className="h-5 w-4/5 bg-gray-300 rounded" />

        <div className="h-4 w-full bg-gray-300 rounded" />
        <div className="h-4 w-11/12 bg-gray-300 rounded" />

        <div className="flex items-center justify-between pt-2">
          <div className="h-6 w-20 bg-gray-300 rounded" />
          <div className="h-4 w-16 bg-gray-300 rounded" />
        </div>
      </div>
    </div>
  );
}

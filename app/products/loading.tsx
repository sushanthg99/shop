export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="h-8 w-40 bg-zinc-200 rounded-lg animate-pulse mb-2" />
          <div className="h-4 w-24 bg-zinc-100 rounded animate-pulse" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar skeleton */}
        <div className="flex gap-3 mb-6">
          <div className="h-10 flex-1 max-w-lg bg-zinc-200 rounded-xl animate-pulse" />
          <div className="h-10 w-36 bg-zinc-200 rounded-xl animate-pulse" />
        </div>
        {/* Pills skeleton */}
        <div className="flex gap-2 mb-8">
          {[80, 100, 90, 110, 85, 95, 75].map((w) => (
            <div key={w} className="h-9 rounded-full bg-zinc-200 animate-pulse" style={{ width: w }} />
          ))}
        </div>
        {/* Grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
              <div className="aspect-[4/3] bg-zinc-200 animate-pulse" />
              <div className="p-4 space-y-2.5">
                <div className="h-3 w-16 bg-zinc-200 rounded animate-pulse" />
                <div className="h-4 w-full bg-zinc-200 rounded animate-pulse" />
                <div className="h-3 w-24 bg-zinc-100 rounded animate-pulse" />
                <div className="h-3 w-full bg-zinc-100 rounded animate-pulse" />
                <div className="h-3 w-3/4 bg-zinc-100 rounded animate-pulse" />
                <div className="flex justify-between items-center pt-2 border-t border-zinc-100">
                  <div className="h-5 w-16 bg-zinc-200 rounded animate-pulse" />
                  <div className="h-8 w-16 bg-zinc-200 rounded-lg animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

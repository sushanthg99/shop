export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Breadcrumb skeleton */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2">
          {[40, 20, 60, 20, 120].map((w, i) => (
            <div key={i} className="h-4 bg-zinc-200 rounded animate-pulse" style={{ width: w }} />
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {/* Image skeleton */}
          <div className="aspect-square rounded-2xl bg-zinc-200 animate-pulse" />
          {/* Details skeleton */}
          <div className="space-y-4">
            <div className="h-3 w-20 bg-zinc-200 rounded animate-pulse" />
            <div className="h-9 w-3/4 bg-zinc-200 rounded-lg animate-pulse" />
            <div className="h-5 w-40 bg-zinc-200 rounded animate-pulse" />
            <div className="h-10 w-32 bg-zinc-200 rounded-lg animate-pulse" />
            <div className="h-px bg-zinc-200" />
            <div className="space-y-2">
              <div className="h-4 w-full bg-zinc-100 rounded animate-pulse" />
              <div className="h-4 w-full bg-zinc-100 rounded animate-pulse" />
              <div className="h-4 w-2/3 bg-zinc-100 rounded animate-pulse" />
            </div>
            <div className="h-12 w-full bg-zinc-200 rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}

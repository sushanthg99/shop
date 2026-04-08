export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Hero skeleton */}
      <div className="h-[520px] bg-gradient-to-br from-slate-900 to-violet-950 animate-pulse" />
      {/* Trust bar skeleton */}
      <div className="bg-white border-b border-zinc-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3">
              <div className="w-11 h-11 rounded-xl bg-zinc-200 animate-pulse shrink-0" />
              <div className="space-y-1.5 flex-1">
                <div className="h-4 w-24 bg-zinc-200 rounded animate-pulse" />
                <div className="h-3 w-32 bg-zinc-100 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Featured grid skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="h-8 w-48 bg-zinc-200 rounded-lg animate-pulse mb-10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
              <div className="aspect-[4/3] bg-zinc-200 animate-pulse" />
              <div className="p-4 space-y-2.5">
                <div className="h-3 w-16 bg-zinc-200 rounded animate-pulse" />
                <div className="h-4 w-full bg-zinc-200 rounded animate-pulse" />
                <div className="h-3 w-24 bg-zinc-100 rounded animate-pulse" />
                <div className="flex justify-between pt-2 border-t border-zinc-100">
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

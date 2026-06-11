'use client';

export default function GallerySkeleton() {
  return (
    <div className="w-full">
      {/* Tabs Skeleton */}
      <div className="py-12 bg-white border-b border-sand-alt sticky top-[80px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none">
          <div className="flex md:justify-center items-center gap-3 min-w-max pb-2 md:pb-0">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="w-36 h-12 rounded-full bg-sand-alt animate-pulse" 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Grid Header Skeleton */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-right mb-10 border-r-4 border-sand-alt pr-4 h-12 w-96 animate-pulse bg-sand-alt rounded mb-16" />

        {/* Grid Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-sand-alt p-0 flex flex-col h-full"
            >
              {/* Image box placeholder */}
              <div className="relative aspect-[4/3] bg-sand-alt animate-pulse w-full" />
              {/* Text metadata details placeholder */}
              <div className="p-8 text-right space-y-4 flex-1">
                <div className="flex justify-between items-center">
                  <div className="w-20 h-6 bg-sand-alt animate-pulse rounded-full" />
                  <div className="w-16 h-4 bg-sand-alt animate-pulse rounded" />
                </div>
                <div className="w-full h-6 bg-sand-alt animate-pulse rounded-md" />
                <div className="w-2/3 h-6 bg-sand-alt animate-pulse rounded-md mt-2" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

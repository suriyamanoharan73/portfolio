function Pulse({ className }: { className: string }) {
  return <div className={`animate-pulse rounded bg-white/4 ${className}`} />;
}

export function HeatmapSkeleton() {
  return (
    <div className="space-y-2">
      <div className="flex gap-1 overflow-hidden">
        {Array.from({ length: 53 }).map((_, w) => (
          <div key={w} className="flex flex-col gap-1">
            {Array.from({ length: 7 }).map((_, d) => (
              <Pulse key={d} className="w-2.5 h-2.5" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div className="flex flex-wrap gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Pulse className="h-3 w-20" />
          <Pulse className="h-7 w-16" />
        </div>
      ))}
    </div>
  );
}

export function RepoSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
          <Pulse className="h-4 w-32" />
          <Pulse className="h-3 w-full" />
          <Pulse className="h-3 w-3/4" />
          <div className="flex gap-3">
            <Pulse className="h-3 w-10" />
            <Pulse className="h-3 w-10" />
            <Pulse className="h-3 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ActivitySkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 py-2">
          <Pulse className="h-7 w-7 rounded-lg flex-shrink-0" />
          <div className="flex-1 space-y-1.5">
            <Pulse className="h-3 w-48" />
            <Pulse className="h-2.5 w-32" />
          </div>
          <Pulse className="h-2.5 w-16" />
        </div>
      ))}
    </div>
  );
}

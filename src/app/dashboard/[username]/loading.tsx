export default function Loading() {
  return (
    <div className="min-h-screen p-4 md:p-8 pt-24 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Profile Card Skeleton */}
      <div className="w-full h-[400px] bg-muted/40 rounded-2xl border border-border/50"></div>
      
      {/* Stats Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="h-[140px] bg-muted/40 rounded-2xl border border-border/50"></div>
            <div className="h-[140px] bg-muted/40 rounded-2xl border border-border/50"></div>
          </div>
          <div className="h-[300px] bg-muted/40 rounded-2xl border border-border/50"></div>
        </div>
        <div className="lg:col-span-1 space-y-6">
          <div className="h-[140px] bg-muted/40 rounded-2xl border border-border/50"></div>
          <div className="h-[140px] bg-muted/40 rounded-2xl border border-border/50"></div>
        </div>
      </div>

      {/* Bottom Row Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[400px] bg-muted/40 rounded-2xl border border-border/50"></div>
        <div className="h-[400px] bg-muted/40 rounded-2xl border border-border/50"></div>
      </div>
    </div>
  );
}

export default function PollSkeleton() {
  return (
    <div className="bg-card rounded-xl border border-border p-6 animate-pulse">
      <div className="mb-4">
        <div className="h-6 bg-muted rounded-lg mb-3 w-3/4" />
        <div className="flex gap-2">
          <div className="h-5 bg-muted rounded-full w-16" />
          <div className="h-5 bg-muted rounded-full w-20" />
          <div className="h-5 bg-muted rounded-full w-16" />
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-1/2" />
      </div>
      <div className="flex gap-2">
        <div className="flex-1 h-10 bg-muted rounded-lg" />
        <div className="flex-1 h-10 bg-muted rounded-lg" />
      </div>
    </div>
  )
}

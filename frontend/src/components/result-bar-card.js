"use client"

export default function ResultBarCard({ option, votes, percentage, isWinning = false, colorIndex = 0 }) {
  const colors = [
    "bg-chart-1",
    "bg-chart-2",
    "bg-chart-3",
    "bg-chart-4",
    "bg-chart-5"
  ]

  return (
    <div className={`${isWinning ? "ring-2 ring-accent/50 p-4 rounded-lg" : ""}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">{option}</h3>
        <span className="text-sm font-medium">
          {votes} votes <span className="text-muted-foreground">({percentage}%)</span>
        </span>
      </div>
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${colors[colorIndex % colors.length]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

import Link from "next/link"

export default function QuickActionCard({ title, description, icon, href, variant = "primary" }) {
  const variantClasses = {
    primary: "bg-primary/10 border-primary/20 hover:border-primary/50",
    secondary: "bg-secondary/10 border-secondary/20 hover:border-secondary/50",
    accent: "bg-accent/10 border-accent/20 hover:border-accent/50",
  }

  const iconClasses = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent",
  }

  return (
    <Link href={href}>
      <div
        className={`rounded-xl border p-6 transition-all duration-200 cursor-pointer ${variantClasses[variant]} group`}
      >
        <div className="flex items-start justify-between mb-3">
          <div className={`text-2xl ${iconClasses[variant]}`}>{icon}</div>
          <svg
            className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
        <h3 className="font-semibold mb-1 text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </Link>
  )
}

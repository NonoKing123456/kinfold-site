import { cn } from "cn"

export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <circle cx="12" cy="16" r="9" className={light ? "fill-lime" : "fill-primary"} />
        <circle cx="20" cy="16" r="9" className="fill-lime mix-blend-multiply" opacity="0.9" />
      </svg>
      <span className={cn("font-display text-xl font-semibold tracking-tight", light && "text-white")}>kinfold</span>
    </span>
  )
}

"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Grid3x3Icon, PaletteIcon } from "lucide-react"
import { cn } from "cn"

const BREAKPOINTS: [string, number][] = [
  ["xl", 1280],
  ["lg", 1024],
  ["md", 768],
  ["sm", 640],
]

/**
 * "Handoff mode" helpers that show how closely the build follows the design:
 * a 12-column layout grid overlay (press G) and the live breakpoint.
 */
export function DevOverlay() {
  const [grid, setGrid] = useState(false)
  const [width, setWidth] = useState<number | null>(null)

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    onResize()
    window.addEventListener("resize", onResize)
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest("input, textarea, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key.toLowerCase() === "g") setGrid((g) => !g)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("resize", onResize)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  const bp = width === null ? "" : (BREAKPOINTS.find(([, min]) => width >= min)?.[0] ?? "base")

  return (
    <>
      {grid && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
          <div className="mx-auto grid h-full max-w-6xl grid-cols-4 gap-5 px-5 md:grid-cols-12 md:gap-6 md:px-8">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={cn("h-full bg-rose-500/10 ring-1 ring-rose-500/25 ring-inset", i >= 4 && "hidden md:block")} />
            ))}
          </div>
        </div>
      )}
      <div
        data-dev-overlay
        className="bg-background/90 fixed bottom-4 left-4 z-[70] hidden items-center gap-1 rounded-full border p-1 text-xs font-medium shadow-lg backdrop-blur md:flex"
      >
        <button
          type="button"
          onClick={() => setGrid(!grid)}
          aria-pressed={grid}
          className={cn(
            "hover:bg-secondary flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors",
            grid && "bg-ink hover:bg-ink text-white",
          )}
        >
          <Grid3x3Icon className="size-3.5" /> Grid <kbd className="bg-foreground/10 rounded px-1 font-sans text-[10px]">G</kbd>
        </button>
        <Link href="/styleguide/" className="hover:bg-secondary flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors">
          <PaletteIcon className="size-3.5" /> Design system
        </Link>
        {width !== null && (
          <span className="text-muted-foreground px-2.5 font-mono text-[11px] tabular-nums">
            {bp} · {width}px
          </span>
        )}
      </div>
    </>
  )
}

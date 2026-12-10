import { ArrowDownLeftIcon, ArrowUpRightIcon, BellIcon, HomeIcon, PlaneIcon, PlusIcon, ShoppingBasketIcon, ZapIcon } from "lucide-react"
import { cn } from "cn"

/** Device frame for the in-code app mockups. Width is set by the caller. */
export function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("bg-ink relative rounded-[2.6rem] p-[0.55rem] shadow-[0_40px_80px_-30px_oklch(0.24_0.045_165/0.55)]", className)}>
      <div className="bg-background relative aspect-[9/19.2] overflow-hidden rounded-[2.1rem]">
        <div className="bg-ink absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full" />
        <div className="flex h-full flex-col px-4 pt-11 pb-3 text-[11px]">{children}</div>
      </div>
    </div>
  )
}

export function Duo({ size = "size-7" }: { size?: string }) {
  return (
    <span className="flex -space-x-2">
      <span className={cn("bg-peach text-ink ring-background grid place-items-center rounded-full text-[9px] font-bold ring-2", size)}>
        AM
      </span>
      <span className={cn("bg-sky text-ink ring-background grid place-items-center rounded-full text-[9px] font-bold ring-2", size)}>
        JO
      </span>
    </span>
  )
}

function Ring({ value, className }: { value: number; className?: string }) {
  const c = 2 * Math.PI * 16
  return (
    <svg viewBox="0 0 40 40" className={cn("-rotate-90", className)}>
      <circle cx="20" cy="20" r="16" fill="none" strokeWidth="5" className="stroke-black/8" />
      <circle
        cx="20"
        cy="20"
        r="16"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-primary"
        strokeDasharray={`${c * value} ${c}`}
      />
    </svg>
  )
}

export function OverviewScreen() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground">Good morning</p>
          <p className="font-display text-sm font-semibold">Alex &amp; Jo</p>
        </div>
        <span className="bg-secondary grid size-7 place-items-center rounded-full">
          <BellIcon className="size-3.5" />
        </span>
      </div>

      <div className="bg-ink mt-3 rounded-2xl p-3.5 text-white">
        <p className="text-white/60">Shared balance</p>
        <p className="font-display mt-0.5 text-[1.65rem] leading-none font-semibold tracking-tight">$8,420.50</p>
        <div className="mt-3 flex gap-1.5">
          <span className="bg-lime text-ink flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold">
            <PlusIcon className="size-3" /> Add money
          </span>
          <span className="flex items-center gap-1 rounded-full bg-white/12 px-2 py-1 text-[10px] font-medium">Split a bill</span>
        </div>
      </div>

      <div className="bg-lime/60 mt-3 flex items-center gap-3 rounded-2xl p-3">
        <div className="relative size-11 shrink-0">
          <Ring value={0.68} className="size-11" />
          <span className="absolute inset-0 grid place-items-center text-[9px] font-bold">68%</span>
        </div>
        <div className="min-w-0">
          <p className="font-semibold">Lisbon trip</p>
          <p className="text-muted-foreground">$2,040 of $3,000</p>
        </div>
        <PlaneIcon className="ml-auto size-4 shrink-0" />
      </div>

      <p className="mt-3.5 mb-1.5 font-semibold">This week</p>
      <ul className="space-y-1.5">
        {[
          { icon: ShoppingBasketIcon, t: "Groceries", who: "Jo paid", a: "-$86.20", bg: "bg-peach" },
          { icon: ZapIcon, t: "Electricity", who: "Split 50/50", a: "-$64.00", bg: "bg-sky" },
          { icon: HomeIcon, t: "Rent pot", who: "Auto-saved", a: "+$900.00", bg: "bg-lilac" },
        ].map((r) => (
          <li key={r.t} className="bg-card flex items-center gap-2.5 rounded-xl px-2.5 py-2 shadow-[0_1px_0_oklch(0_0_0/0.04)]">
            <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg", r.bg)}>
              <r.icon className="size-3.5" />
            </span>
            <span className="min-w-0">
              <span className="block font-medium">{r.t}</span>
              <span className="text-muted-foreground">{r.who}</span>
            </span>
            <span className={cn("ml-auto font-semibold tabular-nums", r.a.startsWith("+") && "text-emerald-700")}>{r.a}</span>
          </li>
        ))}
      </ul>
      <TabBar />
    </>
  )
}

export function GoalsScreen() {
  const goals = [
    { t: "Lisbon trip", v: 0.68, a: "$2,040 / $3,000", bg: "bg-lime/60" },
    { t: "New sofa", v: 0.35, a: "$420 / $1,200", bg: "bg-peach/70" },
    { t: "Emergency fund", v: 0.9, a: "$9,000 / $10,000", bg: "bg-sky/70" },
  ]
  return (
    <>
      <p className="font-display text-lg font-semibold tracking-tight">Our goals</p>
      <p className="text-muted-foreground">3 active · $11,460 saved together</p>
      <ul className="mt-3 space-y-2">
        {goals.map((g) => (
          <li key={g.t} className={cn("rounded-2xl p-3", g.bg)}>
            <div className="flex items-center justify-between">
              <span className="font-semibold">{g.t}</span>
              <Duo size="size-5" />
            </div>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-black/8">
              <div className="bg-primary h-full rounded-full" style={{ width: `${g.v * 100}%` }} />
            </div>
            <p className="text-muted-foreground mt-1.5 tabular-nums">{g.a}</p>
          </li>
        ))}
      </ul>
      <div className="text-muted-foreground mt-2 flex items-center justify-center gap-1 rounded-2xl border border-dashed py-2.5 font-medium">
        <PlusIcon className="size-3.5" /> New goal
      </div>
      <TabBar active={1} />
    </>
  )
}

export function SplitScreen() {
  return (
    <>
      <p className="font-display text-lg font-semibold tracking-tight">Who owes what</p>
      <p className="text-muted-foreground">October · settled fairly by income</p>
      <div className="bg-card mt-3 rounded-2xl p-3.5 shadow-[0_1px_0_oklch(0_0_0/0.04)]">
        <div className="flex h-3 overflow-hidden rounded-full">
          <div className="bg-peach w-[58%]" />
          <div className="bg-sky w-[42%]" />
        </div>
        <div className="mt-2 flex justify-between">
          <span>
            <b>Alex</b> 58%
          </span>
          <span>
            <b>Jo</b> 42%
          </span>
        </div>
      </div>
      <div className="bg-ink mt-2.5 rounded-2xl p-3.5 text-white">
        <p className="text-white/60">To settle up</p>
        <p className="font-display mt-0.5 text-xl font-semibold">Jo → Alex $48.30</p>
        <span className="bg-lime text-ink mt-2.5 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold">Settle in one tap</span>
      </div>
      <ul className="mt-2.5 space-y-1.5">
        {[
          ["Rent", "$1,800", ArrowUpRightIcon],
          ["Internet", "$60", ArrowUpRightIcon],
          ["Refund · IKEA", "$45", ArrowDownLeftIcon],
        ].map(([t, a, I]) => {
          const Icon = I as typeof ArrowUpRightIcon
          return (
            <li key={t as string} className="bg-card flex items-center gap-2 rounded-xl px-2.5 py-2">
              <Icon className="text-muted-foreground size-3.5" />
              <span className="font-medium">{t as string}</span>
              <span className="ml-auto font-semibold tabular-nums">{a as string}</span>
            </li>
          )
        })}
      </ul>
      <TabBar active={2} />
    </>
  )
}

function TabBar({ active = 0 }: { active?: number }) {
  return (
    <div className="bg-card mt-auto flex justify-around rounded-2xl py-2 shadow-[0_-1px_0_oklch(0_0_0/0.04)]">
      {["Home", "Goals", "Split", "Profile"].map((t, i) => (
        <span
          key={t}
          className={cn(
            "text-muted-foreground flex flex-col items-center gap-0.5 text-[9px]",
            i === active && "text-foreground font-semibold",
          )}
        >
          <span className={cn("size-1.5 rounded-full", i === active ? "bg-primary" : "bg-transparent")} />
          {t}
        </span>
      ))}
    </div>
  )
}

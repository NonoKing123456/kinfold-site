import type { Metadata } from "next"
import { BellRingIcon, CalendarClockIcon, CoinsIcon, EyeOffIcon, LockKeyholeIcon, ReceiptIcon, RepeatIcon, UsersIcon } from "lucide-react"
import { Container, CtaBand, PageHero, SectionTitle } from "@/components/kit"
import { GoalsScreen, OverviewScreen, Phone, SplitScreen } from "@/components/phone"
import { Reveal } from "@/components/reveal"
import { cn } from "cn"

export const metadata: Metadata = { title: "Features" }

const ROWS = [
  {
    tag: "Shared goals",
    title: "Save for the big stuff, side by side",
    text: "Create a goal, set a date and decide how much each of you puts in. Kinfold rounds up everyday spending and nudges you both when you're ahead — or a little behind.",
    points: ["Flexible contribution rules", "Round-ups and payday auto-saves", "Celebrate milestones together"],
    bg: "bg-lime/70",
    screen: <GoalsScreen />,
  },
  {
    tag: "Fair splits",
    title: "Split bills fairly, not just evenly",
    text: "Choose 50/50, by income or custom ratios per category. Kinfold keeps a live balance of who owes what and settles up in a single tap.",
    points: ["Income-based ratios", "Recurring bills split automatically", "One-tap settle up"],
    bg: "bg-peach/80",
    screen: <SplitScreen />,
  },
  {
    tag: "One calm view",
    title: "See it all. Share only what you want.",
    text: "Joint accounts, cards and pots in one feed — with private spaces for the things you'd rather keep a surprise.",
    points: ["12,000+ banks supported", "Private by default", "Smart weekly summary"],
    bg: "bg-sky/80",
    screen: <OverviewScreen />,
  },
]

const GRID = [
  { icon: RepeatIcon, t: "Recurring bills", d: "Rent, utilities and subscriptions tracked and split automatically." },
  { icon: ReceiptIcon, t: "Receipt scanning", d: "Snap a receipt and assign items to whoever they belong to." },
  { icon: BellRingIcon, t: "Gentle nudges", d: "Friendly reminders, never guilt trips." },
  { icon: CalendarClockIcon, t: "Payday planning", d: "See what's left after bills before the money lands." },
  { icon: EyeOffIcon, t: "Private spaces", d: "Keep gifts and personal spending just for you." },
  { icon: UsersIcon, t: "Up to 6 members", d: "Perfect for families and shared houses." },
  { icon: CoinsIcon, t: "Multi-currency", d: "Travel together without the exchange-rate maths." },
  { icon: LockKeyholeIcon, t: "Bank-grade security", d: "256-bit encryption and read-only connections." },
]

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Built for the money you share — and the money you don't."
        sub="Three core ideas, a dozen thoughtful details, zero spreadsheets."
      />

      <Container className="space-y-6">
        {ROWS.map((r, i) => (
          <Reveal key={r.tag}>
            <section className={cn("grid items-center gap-10 overflow-hidden rounded-[2rem] p-7 md:grid-cols-2 md:p-14", r.bg)}>
              <div className={cn(i % 2 === 1 && "md:order-2")}>
                <p className="text-sm font-semibold">{r.tag}</p>
                <h2 className="font-display mt-3 text-3xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl">{r.title}</h2>
                <p className="text-ink/70 mt-5 text-lg leading-relaxed">{r.text}</p>
                <ul className="mt-7 space-y-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 font-medium">
                      <span className="bg-ink size-2 rounded-full" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center">
                <Phone className="w-60 md:w-64">{r.screen}</Phone>
              </div>
            </section>
          </Reveal>
        ))}
      </Container>

      <section className="py-24 md:py-32">
        <Container>
          <SectionTitle eyebrow="And the details" title="Small things that make a big difference" />
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {GRID.map((g, i) => (
              <Reveal key={g.t} delay={(i % 4) * 70}>
                <span className="bg-secondary grid size-12 place-items-center rounded-2xl">
                  <g.icon className="size-5" />
                </span>
                <h3 className="font-display mt-4 text-lg font-semibold">{g.t}</h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">{g.d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}

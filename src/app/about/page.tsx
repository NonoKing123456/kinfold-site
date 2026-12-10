import type { Metadata } from "next"
import { Container, CtaBand, PageHero, SectionTitle } from "@/components/kit"
import { Reveal } from "@/components/reveal"
import { cn } from "cn"

export const metadata: Metadata = { title: "About" }

const VALUES = [
  {
    t: "Fair beats equal",
    d: "Real households don't split everything down the middle. Our tools adapt to how you actually live.",
    bg: "bg-lime/70",
  },
  { t: "Calm by design", d: "No red alerts, no shame. Money apps should lower your heart rate, not raise it.", bg: "bg-peach/80" },
  { t: "Private by default", d: "You decide what's shared. We never sell data — our only customers are you.", bg: "bg-sky/80" },
]

const TEAM = [
  ["Priya Natarajan", "Co-founder, CEO", "bg-peach"],
  ["Tom Becker", "Co-founder, CTO", "bg-sky"],
  ["Lena Ortiz", "Head of Design", "bg-lime"],
  ["Sam Okafor", "Head of Product", "bg-lilac"],
  ["Mei Tanaka", "Lead Engineer", "bg-peach"],
  ["Jonas Weber", "Money Coach in Residence", "bg-sky"],
]

const TIMELINE = [
  ["2021", "Priya and Tom build a spreadsheet to stop arguing about rent. Friends ask for a copy."],
  ["2022", "Kinfold launches in private beta with 2,000 couples."],
  ["2024", "Household plan launches for families and shared houses."],
  ["2026", "180,000 households and $2.1B saved toward shared goals."],
]

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We started Kinfold because money was the thing we never talked about."
        sub="Now we help 180,000 households talk about it a little more — and argue about it a lot less."
      />

      <section className="pb-24">
        <Container className="grid gap-5 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.t} delay={i * 100}>
              <div className={cn("flex h-full flex-col rounded-[1.75rem] p-8", v.bg)}>
                <span className="font-display text-sm font-semibold">0{i + 1}</span>
                <h2 className="font-display mt-16 text-3xl font-semibold tracking-tight">{v.t}</h2>
                <p className="text-ink/70 mt-3 leading-relaxed">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-ink py-24 text-white">
        <Container className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="text-lime text-sm font-semibold">Our story</p>
            <h2 className="font-display mt-3 text-4xl leading-[1.02] font-semibold tracking-[-0.035em] md:text-5xl">
              From a shared spreadsheet to 180k homes.
            </h2>
          </Reveal>
          <ol className="relative border-l border-white/15">
            {TIMELINE.map(([year, text], i) => (
              <Reveal key={year} delay={i * 90}>
                <li className="relative pb-10 pl-8 last:pb-0">
                  <span className="bg-lime ring-ink absolute top-1.5 -left-[7px] size-3.5 rounded-full ring-4" />
                  <p className="font-display text-lime text-2xl font-semibold">{year}</p>
                  <p className="mt-1.5 max-w-md text-white/70">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionTitle eyebrow="The team" title="Small team, big feelings about fairness" />
          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3">
            {TEAM.map(([name, role, bg], i) => (
              <Reveal key={name} delay={(i % 3) * 80}>
                <div className="group">
                  <div
                    className={cn(
                      "grid aspect-[4/3] place-items-center rounded-[1.5rem] transition-transform duration-300 group-hover:-rotate-1",
                      bg,
                    )}
                  >
                    <span className="font-display text-ink/80 text-5xl font-semibold tracking-tight md:text-6xl">{initials(name)}</span>
                  </div>
                  <p className="font-display mt-4 text-lg font-semibold">{name}</p>
                  <p className="text-muted-foreground text-sm">{role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}

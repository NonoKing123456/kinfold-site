import { HeartHandshakeIcon, ScaleIcon, ShieldCheckIcon, SparklesIcon, StarIcon, TargetIcon } from "lucide-react"
import { ButtonLink, Container, CtaBand, SectionTitle } from "@/components/kit"
import { Duo, GoalsScreen, OverviewScreen, Phone, SplitScreen } from "@/components/phone"
import { Reveal } from "@/components/reveal"
import { cn } from "cn"

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Pillars />
      <Steps />
      <Quote />
      <div className="pt-24">
        <CtaBand />
      </div>
    </>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-20 md:pt-16 md:pb-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <span className="bg-secondary inline-flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm font-medium">
            <Duo size="size-6" />
            Trusted by 180,000 couples &amp; housemates
          </span>
          <h1 className="font-display mt-6 text-[3.4rem] leading-[0.92] font-semibold tracking-[-0.055em] text-balance md:text-[5.6rem]">
            Money, shared{" "}
            <span className="relative inline-block">
              beautifully
              <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full" aria-hidden preserveAspectRatio="none">
                <path d="M3 14 C 80 4, 200 4, 297 12" fill="none" stroke="var(--color-lime)" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>
          <p className="text-muted-foreground mt-7 max-w-md text-lg text-pretty md:text-xl">
            Kinfold gives couples and households one calm place for joint goals, fair bill splitting and everything you pay for together.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/pricing/" arrow>
              Get started free
            </ButtonLink>
            <ButtonLink href="/features/" variant="outline">
              See how it works
            </ButtonLink>
          </div>
          <div className="mt-9 flex items-center gap-3 text-sm">
            <div className="flex text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="size-4 fill-current" />
              ))}
            </div>
            <span>
              <b>4.8</b> <span className="text-muted-foreground">· 21k app store reviews</span>
            </span>
          </div>
        </Reveal>

        <Reveal delay={150} className="relative mx-auto w-full max-w-[30rem]">
          <div aria-hidden className="bg-lime absolute top-10 left-2 size-72 rounded-full md:size-80" />
          <div aria-hidden className="bg-peach absolute right-0 bottom-6 size-56 rounded-full" />
          <div aria-hidden className="bg-sky absolute top-0 right-10 size-24 rounded-full" />
          <div className="relative flex justify-center pt-4">
            <Phone className="w-[15rem] -rotate-3 md:w-[16.5rem]">
              <OverviewScreen />
            </Phone>
          </div>
          <div className="animate-float bg-card absolute top-24 -left-2 flex items-center gap-2.5 rounded-2xl p-3 pr-4 text-sm shadow-xl md:-left-6">
            <span className="bg-peach grid size-9 place-items-center rounded-full font-bold">JO</span>
            <span>
              <b className="block">Jo added $50</b>
              <span className="text-muted-foreground">to Lisbon trip ✈️</span>
            </span>
          </div>
          <div className="animate-float bg-ink absolute right-0 bottom-20 rounded-2xl p-3.5 text-sm text-white shadow-xl [animation-delay:-2.5s] md:-right-4">
            <p className="text-white/60">You&apos;re all square</p>
            <p className="font-display text-lg font-semibold">$0.00 owed</p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

const STATS = [
  ["$2.1B", "saved toward shared goals"],
  ["7 hrs", "saved per household each month"],
  ["93%", "say money talks got easier"],
  ["180k", "households on Kinfold"],
]

function Stats() {
  return (
    <section className="bg-secondary/50 border-y">
      <Container className="grid grid-cols-2 md:grid-cols-4">
        {STATS.map(([n, l], i) => (
          <Reveal
            key={l}
            delay={i * 70}
            className={cn("px-2 py-10 md:px-6", i % 2 === 1 && "border-l", i > 1 && "border-t md:border-t-0", i === 2 && "md:border-l")}
          >
            <p className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{n}</p>
            <p className="text-muted-foreground mt-2 text-sm">{l}</p>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}

const PILLARS = [
  {
    icon: TargetIcon,
    title: "Shared goals",
    text: "Save for the trip, the sofa or the safety net — together, with progress you can both see.",
    bg: "bg-lime/70",
    screen: <GoalsScreen />,
  },
  {
    icon: ScaleIcon,
    title: "Fair splits",
    text: "Split 50/50 or by income. Kinfold keeps a running tab so nobody has to.",
    bg: "bg-peach/80",
    screen: <SplitScreen />,
  },
  {
    icon: HeartHandshakeIcon,
    title: "One calm view",
    text: "Joint and personal accounts side by side — share what you want, keep private what you don't.",
    bg: "bg-sky/80",
    screen: <OverviewScreen />,
  },
]

function Pillars() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionTitle
          eyebrow="Why Kinfold"
          title="Everything you share, finally in one place"
          sub="Built with couples therapists and money coaches to take the friction out of shared finances."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 110}>
              <article className={cn("group flex h-full flex-col overflow-hidden rounded-[1.75rem]", p.bg)}>
                <div className="p-7 pb-0">
                  <span className="bg-background/70 grid size-11 place-items-center rounded-full">
                    <p.icon className="size-5" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="text-ink/70 mt-2 text-[0.95rem] leading-relaxed">{p.text}</p>
                </div>
                <div className="mt-8 flex h-72 justify-center overflow-hidden">
                  <Phone className="w-56 shrink-0 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                    {p.screen}
                  </Phone>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

const STEPS = [
  { icon: SparklesIcon, t: "Invite your person", d: "Send a link to your partner, roommate or family. They join in seconds." },
  { icon: ShieldCheckIcon, t: "Connect accounts", d: "Bank-grade, read-only connections to 12,000 banks. Share only what you choose." },
  { icon: TargetIcon, t: "Set a goal together", d: "Pick something you're saving for and let Kinfold round up spare change." },
]

function Steps() {
  return (
    <section className="bg-ink py-24 text-white md:py-32">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal>
            <p className="text-lime text-sm font-semibold">Getting started</p>
            <h2 className="font-display mt-3 text-4xl leading-[1.02] font-semibold tracking-[-0.035em] md:text-[3.4rem]">
              Up and running before the kettle boils.
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/65">
              No spreadsheets, no awkward conversations about who paid for what last Tuesday.
            </p>
          </Reveal>
        </div>
        <ol className="space-y-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 110}>
              <li className="flex gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.07]">
                <span className="font-display text-lime text-5xl leading-none font-semibold">0{i + 1}</span>
                <div>
                  <h3 className="font-display flex items-center gap-2 text-xl font-semibold">
                    {s.t} <s.icon className="size-4 text-white/50" />
                  </h3>
                  <p className="mt-1.5 text-white/65">{s.d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function Quote() {
  return (
    <section className="pt-24 md:pt-32">
      <Container>
        <Reveal>
          <figure className="bg-peach relative overflow-hidden rounded-[2rem] px-7 py-14 md:px-16 md:py-20">
            <span aria-hidden className="font-display text-ink/10 absolute -top-10 right-8 text-[16rem] leading-none">
              ”
            </span>
            <blockquote className="font-display relative max-w-3xl text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-balance md:text-[2.7rem]">
              We used to have the same argument about bills every month. Now we just open Kinfold, see we&apos;re square, and talk about
              where we&apos;re going next.
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-3">
              <Duo size="size-11" />
              <span>
                <b className="block">Alex &amp; Jo</b>
                <span className="text-ink/65">Together since 2019 · saving for Lisbon</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  )
}

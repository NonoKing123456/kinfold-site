import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { cn } from "cn"

/* Shared building blocks — documented on /styleguide */

export const btn = {
  base: "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-ring/30 focus-visible:outline-none active:translate-y-0 disabled:pointer-events-none disabled:opacity-50",
  primary: "bg-primary text-primary-foreground hover:shadow-[0_10px_24px_-10px_var(--color-primary)]",
  lime: "bg-lime text-ink hover:shadow-[0_10px_24px_-10px_oklch(0.6_0.17_122)]",
  outline: "border border-foreground/15 bg-transparent hover:border-foreground/40",
  ghostLight: "border border-white/20 text-white hover:border-white/50",
}

/** Text input / textarea style. Lives here (not in a client module) so server pages can use it too. */
export const field =
  "w-full rounded-2xl border border-input bg-card px-4 py-3.5 text-base transition-shadow outline-none placeholder:text-muted-foreground/70 focus:border-ring focus:ring-4 focus:ring-ring/15 aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/10 md:text-[0.95rem]"

export function ButtonLink({
  href,
  variant = "primary",
  arrow,
  className,
  children,
}: {
  href: string
  variant?: keyof Omit<typeof btn, "base">
  arrow?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <Link href={href} className={cn(btn.base, btn[variant], className)}>
      {children}
      {arrow && <ArrowRightIcon className="size-4" />}
    </Link>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-primary inline-flex items-center gap-2 text-sm font-semibold", className)}>
      <span className="bg-lime ring-lime/30 size-1.5 rounded-full ring-4" />
      {children}
    </p>
  )
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-6xl px-5 md:px-8", className)}>{children}</div>
}

export function SectionTitle({
  eyebrow,
  title,
  sub,
  center,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  sub?: string
  center?: boolean
  className?: string
}) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-display mt-3 text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance md:text-[3.4rem]">{title}</h2>
      {sub && <p className="text-muted-foreground mt-4 text-lg text-pretty">{sub}</p>}
    </Reveal>
  )
}

/** Top-of-page hero for inner pages. */
export function PageHero({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  sub?: string
  children?: React.ReactNode
}) {
  return (
    <section className="pt-14 pb-16 md:pt-20 md:pb-20">
      <Container>
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display mt-4 max-w-4xl text-[2.9rem] leading-[0.98] font-semibold tracking-[-0.045em] text-balance md:text-7xl">
            {title}
          </h1>
          {sub && <p className="text-muted-foreground mt-6 max-w-xl text-lg text-pretty md:text-xl">{sub}</p>}
          {children}
        </Reveal>
      </Container>
    </section>
  )
}

export function CtaBand() {
  return (
    <Container>
      <Reveal>
        <div className="bg-lime text-ink relative overflow-hidden rounded-[2rem] px-6 py-14 md:px-14 md:py-16">
          <div aria-hidden className="bg-peach/70 absolute -right-16 -bottom-24 size-80 rounded-full" />
          <div aria-hidden className="bg-sky/60 absolute right-36 -bottom-32 size-64 rounded-full mix-blend-multiply" />
          <div className="relative max-w-xl">
            <h2 className="font-display text-4xl leading-[1.02] font-semibold tracking-[-0.035em] md:text-5xl">
              Ready to stop doing money maths at dinner?
            </h2>
            <p className="text-ink/70 mt-4 text-lg">Free for two people, forever. Set up in under three minutes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/pricing/" arrow>
                Get started free
              </ButtonLink>
              <ButtonLink href="/features/" variant="outline" className="border-ink/20">
                Explore features
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-border divide-y border-y">
      {items.map((f) => (
        <details key={f.q} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
          <summary className="font-display flex cursor-pointer list-none items-center gap-6 py-5 text-xl font-semibold tracking-tight">
            {f.q}
            <span className="group-open:bg-lime group-open:border-lime ml-auto grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 group-open:rotate-45">
              <span className="text-lg leading-none">+</span>
            </span>
          </summary>
          <p className="text-muted-foreground max-w-2xl pb-6 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

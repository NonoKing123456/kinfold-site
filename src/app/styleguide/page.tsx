import type { Metadata } from "next"
import { ArrowRightIcon, BellIcon, HeartHandshakeIcon, PlaneIcon, ScaleIcon, ShieldCheckIcon, TargetIcon } from "lucide-react"
import { Container, Eyebrow, PageHero, btn, field } from "@/components/kit"
import { Duo, OverviewScreen, Phone } from "@/components/phone"
import { cn } from "cn"

export const metadata: Metadata = { title: "Design system" }

const COLORS = [
  { name: "Ink", token: "--ink", value: "oklch(0.24 0.045 165)", cls: "bg-ink", dark: true, use: "Text, dark sections" },
  { name: "Forest", token: "--primary", value: "oklch(0.36 0.075 165)", cls: "bg-primary", dark: true, use: "Primary buttons, links" },
  { name: "Lime", token: "--lime", value: "oklch(0.91 0.17 122)", cls: "bg-lime", use: "Accent, highlights" },
  { name: "Peach", token: "--peach", value: "oklch(0.86 0.09 45)", cls: "bg-peach", use: "Cards, illustrations" },
  { name: "Sky", token: "--sky", value: "oklch(0.88 0.06 230)", cls: "bg-sky", use: "Cards, illustrations" },
  { name: "Lilac", token: "--lilac", value: "oklch(0.86 0.07 300)", cls: "bg-lilac", use: "Categories" },
  { name: "Cream", token: "--background", value: "oklch(0.978 0.012 95)", cls: "bg-background", use: "Page background" },
  { name: "Mist", token: "--secondary", value: "oklch(0.945 0.02 110)", cls: "bg-secondary", use: "Surfaces, chips" },
]

const TYPE = [
  {
    name: "Display",
    spec: "Bricolage 88 / 0.92 / -5.5%",
    cls: "font-display text-[3.4rem] leading-[0.92] font-semibold tracking-[-0.055em] md:text-[5.5rem]",
    sample: "Money, shared",
  },
  {
    name: "Heading 1",
    spec: "Bricolage 72 / 0.98 / -4.5%",
    cls: "font-display text-5xl leading-[0.98] font-semibold tracking-[-0.045em] md:text-7xl",
    sample: "Fair, not equal",
  },
  {
    name: "Heading 2",
    spec: "Bricolage 54 / 1.02 / -3.5%",
    cls: "font-display text-4xl leading-[1.02] font-semibold tracking-[-0.035em] md:text-[3.4rem]",
    sample: "One calm view",
  },
  {
    name: "Heading 3",
    spec: "Bricolage 24 / 1.2 / -1%",
    cls: "font-display text-2xl font-semibold tracking-tight",
    sample: "Shared goals",
  },
  { name: "Body large", spec: "Inter 20 / 1.6", cls: "text-xl leading-relaxed", sample: "Everything you share, finally in one place." },
  {
    name: "Body",
    spec: "Inter 16 / 1.6",
    cls: "text-base leading-relaxed",
    sample: "Split 50/50 or by income. Kinfold keeps a running tab so nobody has to.",
  },
  { name: "Caption", spec: "Inter 14 / 1.4 / Medium", cls: "text-sm font-medium text-muted-foreground", sample: "21k app store reviews" },
]

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
const RADII = [
  ["sm", "0.6rem", "rounded-sm"],
  ["md", "0.8rem", "rounded-md"],
  ["lg", "1rem", "rounded-lg"],
  ["2xl", "1.5rem", "rounded-[1.5rem]"],
  ["card", "1.75rem", "rounded-[1.75rem]"],
  ["full", "9999px", "rounded-full"],
]
const BREAKPOINTS = [
  ["base", "0 – 639px", "4 columns · 20px gutter · 20px margin"],
  ["sm", "640px", "4 columns · 20px gutter"],
  ["md", "768px", "12 columns · 24px gutter · 32px margin"],
  ["lg", "1024px", "12 columns · 24px gutter"],
  ["xl", "1280px", "12 columns · max width 1152px"],
]

export default function StyleguidePage() {
  return (
    <>
      <PageHero
        eyebrow="Design system"
        title="The Kinfold design system, in code."
        sub="Every colour, type style and component on this site comes from these tokens — the same structure as the Figma library, so design and code never drift apart."
      >
        <p className="bg-secondary mt-6 hidden items-center gap-2 rounded-full px-4 py-2 text-sm md:inline-flex">
          Tip: press <kbd className="bg-card rounded-md border px-1.5 font-mono text-xs">G</kbd> anywhere to toggle the 12-column layout
          grid.
        </p>
      </PageHero>

      <Container className="space-y-24">
        <Block title="Colour" note="8 tokens · defined as CSS variables in OKLCH for consistent contrast">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {COLORS.map((c) => (
              <div key={c.token} className="bg-card overflow-hidden rounded-[1.5rem] border">
                <div className={cn("font-display flex h-28 items-end p-4 text-lg font-semibold", c.cls, c.dark && "text-white")}>
                  {c.name}
                </div>
                <div className="space-y-0.5 p-4 text-xs">
                  <p className="font-mono font-semibold">{c.token}</p>
                  <p className="text-muted-foreground font-mono">{c.value}</p>
                  <p className="text-muted-foreground pt-1">{c.use}</p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Typography" note="Bricolage Grotesque for display · Inter for UI and body">
          <div className="bg-card divide-y rounded-[1.75rem] border">
            {TYPE.map((t) => (
              <div key={t.name} className="grid items-baseline gap-2 p-6 md:grid-cols-[13rem_1fr] md:gap-8 md:p-8">
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-muted-foreground font-mono text-xs">{t.spec}</p>
                </div>
                <p className={cn("min-w-0 break-words", t.cls)}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Block>

        <div className="grid gap-16 md:grid-cols-2">
          <Block title="Spacing" note="4px base unit">
            <div className="space-y-2.5">
              {SPACING.map((s) => (
                <div key={s} className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground w-12 font-mono">{s}px</span>
                  <span className="bg-primary h-4 rounded-sm" style={{ width: s * 2.2 }} />
                </div>
              ))}
            </div>
          </Block>
          <Block title="Radius" note="Soft, friendly corners">
            <div className="grid grid-cols-3 gap-4">
              {RADII.map(([n, v, cls]) => (
                <div key={n} className="text-center">
                  <div className={cn("border-ink bg-lime/60 mx-auto size-20 border-2", cls)} />
                  <p className="mt-2 text-sm font-semibold">{n}</p>
                  <p className="text-muted-foreground font-mono text-xs">{v}</p>
                </div>
              ))}
            </div>
          </Block>
        </div>

        <Block title="Buttons" note="48px tall · lift on hover · 4px focus ring">
          <div className="bg-card flex flex-wrap items-center gap-4 rounded-[1.75rem] border p-8">
            <span className={cn(btn.base, btn.primary)}>
              Primary <ArrowRightIcon className="size-4" />
            </span>
            <span className={cn(btn.base, btn.lime)}>Accent</span>
            <span className={cn(btn.base, btn.outline)}>Outline</span>
            <span className={cn(btn.base, btn.primary, "ring-ring/30 ring-4")}>Focused</span>
            <span className={cn(btn.base, btn.primary, "pointer-events-none opacity-50")}>Disabled</span>
            <span className="bg-ink rounded-full p-3">
              <span className={cn(btn.base, btn.ghostLight)}>On dark</span>
            </span>
          </div>
        </Block>

        <Block title="Form fields" note="Default, focus and error states">
          <div className="bg-card grid gap-6 rounded-[1.75rem] border p-8 md:grid-cols-3">
            <div>
              <p className="mb-2 text-sm font-semibold">Default</p>
              <input readOnly placeholder="alex@example.com" className={field} aria-label="Default field example" tabIndex={-1} />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">Focus</p>
              <input
                readOnly
                value="alex@kinfold"
                className={cn(field, "border-ring ring-ring/15 ring-4")}
                aria-label="Focused field example"
                tabIndex={-1}
              />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">Error</p>
              <input readOnly value="alex@" aria-invalid className={field} aria-label="Error field example" tabIndex={-1} />
              <p className="text-destructive mt-1.5 text-sm">Enter a valid email address</p>
            </div>
          </div>
        </Block>

        <Block title="Components" note="Composed from the tokens above">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="bg-lime/70 rounded-[1.75rem] p-7">
              <span className="bg-background/70 grid size-11 place-items-center rounded-full">
                <TargetIcon className="size-5" />
              </span>
              <p className="font-display mt-5 text-2xl font-semibold tracking-tight">Feature card</p>
              <p className="text-ink/70 mt-2 text-sm">Pastel surface, icon chip, display title and body copy.</p>
            </div>
            <div className="bg-card space-y-4 rounded-[1.75rem] border p-7">
              <Eyebrow>Eyebrow label</Eyebrow>
              <div className="flex flex-wrap gap-2">
                {["Guides", "Relationships", "Households"].map((t) => (
                  <span key={t} className="bg-secondary rounded-full px-3 py-1 text-sm font-medium">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <Duo size="size-10" />
                <span className="text-sm">
                  <b className="block">Avatar pair</b>
                  <span className="text-muted-foreground">Shared ownership</span>
                </span>
              </div>
              <div className="text-foreground/70 flex gap-3">
                {[BellIcon, PlaneIcon, ScaleIcon, ShieldCheckIcon, HeartHandshakeIcon].map((I, i) => (
                  <I key={i} className="size-5" />
                ))}
              </div>
            </div>
            <div className="bg-sky/70 flex h-72 justify-center overflow-hidden rounded-[1.75rem] pt-7 md:h-auto">
              <Phone className="w-48 shrink-0">
                <OverviewScreen />
              </Phone>
            </div>
          </div>
        </Block>

        <Block title="Breakpoints & grid" note="Mobile-first · press G to see the grid on any page">
          <div className="bg-card overflow-x-auto rounded-[1.75rem] border">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <tbody>
                {BREAKPOINTS.map(([n, w, g]) => (
                  <tr key={n} className="border-b last:border-0">
                    <td className="px-6 py-4 font-mono font-semibold">{n}</td>
                    <td className="text-muted-foreground px-6 py-4 font-mono">{w}</td>
                    <td className="px-6 py-4">{g}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>
      </Container>
    </>
  )
}

function Block({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section id={title.toLowerCase().split(" ")[0]} className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b pb-4">
        <h2 className="font-display text-3xl font-semibold tracking-tight">{title}</h2>
        <p className="text-muted-foreground text-sm">{note}</p>
      </div>
      {children}
    </section>
  )
}

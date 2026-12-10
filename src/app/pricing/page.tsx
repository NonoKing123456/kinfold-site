import type { Metadata } from "next"
import { CheckIcon, MinusIcon } from "lucide-react"
import { Container, CtaBand, Faq, PageHero, SectionTitle } from "@/components/kit"
import { PricingPlans } from "@/components/pricing-plans"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = { title: "Pricing" }

const TABLE: [string, (boolean | string)[]][] = [
  ["Members", ["2", "2", "Up to 6"]],
  ["Shared goals", ["3", "Unlimited", "Unlimited"]],
  ["Bank connections", ["2 each", "Unlimited", "Unlimited"]],
  ["50/50 splitting", [true, true, true]],
  ["Income-based splits", [false, true, true]],
  ["Receipt scanning", [false, true, true]],
  ["Private spaces", [false, true, true]],
  ["Multi-currency", [false, false, true]],
  ["Priority support", [false, false, true]],
]

const FAQS = [
  {
    q: "Is Kinfold really free for two people?",
    a: "Yes. The Duo plan is free forever with no card required. You only pay if you want unlimited goals, smarter splits or more members.",
  },
  { q: "Do we each need to pay?", a: "No — one subscription covers the whole household, whoever pays for it." },
  {
    q: "Can Kinfold move money without asking?",
    a: "Never. Bank connections are read-only. Transfers only happen when one of you taps to approve them.",
  },
  {
    q: "What happens if we break up?",
    a: "Each person can leave a shared space at any time and keeps their own history. Shared goals are settled up fairly before they close.",
  },
]

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="One simple price for your whole household."
        sub="Start free. Upgrade when Kinfold has paid for itself — most households save the subscription in their first month."
      >
        <div className="mt-10">
          <PricingPlans />
        </div>
      </PageHero>

      <section className="pb-24">
        <Container>
          <SectionTitle title="Compare plans" />
          <Reveal className="bg-card mt-10 overflow-x-auto rounded-[1.75rem] border">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-muted-foreground px-6 py-5 font-medium">Feature</th>
                  {["Duo", "Together", "Household"].map((p) => (
                    <th key={p} className="font-display px-6 py-5 text-base font-semibold">
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TABLE.map(([feature, vals]) => (
                  <tr key={feature} className="even:bg-secondary/40 border-b last:border-0">
                    <td className="px-6 py-4 font-medium">{feature}</td>
                    {vals.map((v, i) => (
                      <td key={i} className="px-6 py-4">
                        {v === true ? (
                          <CheckIcon className="size-4.5" aria-label="Included" />
                        ) : v === false ? (
                          <MinusIcon className="text-muted-foreground/50 size-4.5" aria-label="Not included" />
                        ) : (
                          v
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <SectionTitle eyebrow="FAQ" title="Good questions" />
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}

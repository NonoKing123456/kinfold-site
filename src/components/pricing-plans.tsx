"use client"

import { useState } from "react"
import { CheckIcon } from "lucide-react"
import { ButtonLink } from "@/components/kit"
import { Reveal } from "@/components/reveal"
import { cn } from "cn"

const PLANS = [
  {
    name: "Duo",
    price: 0,
    blurb: "Everything two people need to get started.",
    features: ["2 members", "3 shared goals", "50/50 bill splitting", "Connect 2 banks each"],
    cta: "Start free",
    bg: "bg-card",
  },
  {
    name: "Together",
    price: 6,
    blurb: "For couples who want the full picture.",
    features: ["Everything in Duo", "Unlimited goals", "Income-based splits", "Receipt scanning", "Private spaces"],
    cta: "Try free for 30 days",
    bg: "bg-lime",
    popular: true,
  },
  {
    name: "Household",
    price: 10,
    blurb: "For families and shared houses.",
    features: ["Everything in Together", "Up to 6 members", "Kids' pocket money", "Multi-currency", "Priority support"],
    cta: "Try free for 30 days",
    bg: "bg-card",
  },
]

export function PricingPlans() {
  const [yearly, setYearly] = useState(true)
  return (
    <>
      <div role="radiogroup" aria-label="Billing period" className="bg-secondary inline-flex rounded-full p-1 text-sm font-semibold">
        {[
          [false, "Monthly"],
          [true, "Yearly · 2 months free"],
        ].map(([v, label]) => (
          <button
            key={label as string}
            type="button"
            role="radio"
            aria-checked={yearly === v}
            onClick={() => setYearly(v as boolean)}
            className={cn(
              "rounded-full px-5 py-2.5 transition-all",
              yearly === v ? "bg-ink text-white shadow" : "text-foreground/60 hover:text-foreground",
            )}
          >
            {label as string}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {PLANS.map((p, i) => {
          const monthly = yearly ? Math.round(((p.price * 10) / 12) * 100) / 100 : p.price
          return (
            <Reveal key={p.name} delay={i * 90}>
              <div className={cn("relative flex h-full flex-col rounded-[1.75rem] border p-8", p.bg, p.popular && "border-transparent")}>
                {p.popular && (
                  <span className="bg-ink absolute top-8 right-8 rounded-full px-3 py-1 text-xs font-semibold text-white">Most loved</span>
                )}
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                <p className={cn("mt-1.5 text-sm", p.popular ? "text-ink/70" : "text-muted-foreground")}>{p.blurb}</p>
                <p className="mt-8 flex items-baseline gap-1.5">
                  <span className="font-display text-6xl font-semibold tracking-[-0.04em] tabular-nums">
                    ${monthly % 1 ? monthly.toFixed(2) : monthly}
                  </span>
                  <span className={cn("text-sm", p.popular ? "text-ink/70" : "text-muted-foreground")}>/ month</span>
                </p>
                <p className={cn("mt-1 h-5 text-xs", p.popular ? "text-ink/60" : "text-muted-foreground")}>
                  {p.price === 0
                    ? "Free forever"
                    : yearly
                      ? `$${p.price * 10} billed yearly per household`
                      : "Billed monthly per household"}
                </p>
                <ul className="mt-8 mb-10 space-y-3 text-[0.95rem]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <CheckIcon className="mt-0.5 size-4.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/contact/" variant={p.popular ? "primary" : "outline"} className="mt-auto w-full">
                  {p.cta}
                </ButtonLink>
              </div>
            </Reveal>
          )
        })}
      </div>
    </>
  )
}

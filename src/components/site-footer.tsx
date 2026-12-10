import Link from "next/link"
import { Logo } from "@/components/logo"

const COLS = [
  {
    title: "Product",
    links: [
      ["Features", "/features/"],
      ["Pricing", "/pricing/"],
      ["Design system", "/styleguide/"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about/"],
      ["Journal", "/blog/"],
      ["Contact", "/contact/"],
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink mt-24 text-white">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm text-white/60">
              The shared money app for couples, roommates and families. One calm view of everything you share.
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="text-lime text-sm font-semibold">{c.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p
          aria-hidden
          className="font-display mt-14 text-[clamp(4rem,17vw,13rem)] leading-[0.8] font-semibold tracking-[-0.06em] text-white/[0.07] select-none"
        >
          kinfold
        </p>
        <p className="mt-8 border-t border-white/10 pt-6 text-xs text-white/45">
          Kinfold is a fictional brand — a portfolio demo of a multi-page website built from a design system. Names, numbers and quotes are
          illustrative.
        </p>
      </div>
    </footer>
  )
}

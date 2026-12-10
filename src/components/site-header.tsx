"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowUpRightIcon, MenuIcon, XIcon } from "lucide-react"
import { Logo } from "@/components/logo"
import { cn } from "cn"

export const NAV = [
  { href: "/features/", label: "Features" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Journal" },
  { href: "/contact/", label: "Contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close the mobile menu on navigation (adjusting state during render) and lock page scroll while it is open
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
  }, [open])

  const isActive = (href: string) => pathname === href || pathname === href.slice(0, -1) || pathname.startsWith(href)

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled || open ? "bg-background/90 backdrop-blur-md" : "bg-background",
      )}
    >
      <div className={cn("border-b transition-colors", scrolled || open ? "border-border" : "border-transparent")}>
        <nav className="mx-auto flex h-18 max-w-6xl items-center gap-8 px-5 md:px-8">
          <Link href="/" aria-label="Kinfold home" className="shrink-0">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={cn(
                    "text-foreground/65 hover:text-foreground relative rounded-full px-3.5 py-2 text-[0.94rem] font-medium transition-colors",
                    isActive(n.href) && "bg-secondary text-foreground",
                  )}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/pricing/"
              className="bg-primary text-primary-foreground hidden h-11 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Get the app <ArrowUpRightIcon className="size-4" />
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* mobile menu */}
      <div
        className={cn(
          "bg-background fixed inset-x-0 top-18 z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto px-5 pt-6 pb-8 transition-all duration-300 md:hidden",
          open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <ul className="space-y-1">
          {[{ href: "/", label: "Home" }, ...NAV].map((n, i) => (
            <li
              key={n.href}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              className={cn("transition-all duration-300", open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}
            >
              <Link
                href={n.href}
                className={cn(
                  "font-display block rounded-2xl px-4 py-3 text-3xl font-semibold tracking-tight",
                  (n.href === "/" ? pathname === "/" : isActive(n.href)) && "bg-secondary",
                )}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/pricing/"
          className="bg-primary text-primary-foreground mt-6 flex h-13 items-center justify-center gap-2 rounded-full text-base font-semibold"
        >
          Get the app <ArrowUpRightIcon className="size-4" />
        </Link>
      </div>
    </header>
  )
}

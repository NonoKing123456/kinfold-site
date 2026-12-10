import type { Metadata } from "next"
import { Inter, Bricolage_Grotesque } from "next/font/google"
import { Toaster } from "sonner"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { DevOverlay } from "@/components/dev-overlay"
import "./globals.css"

const inter = Inter({ variable: "--font-sans", subsets: ["latin"] })
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Kinfold — Money, shared beautifully",
    template: "%s · Kinfold",
  },
  description:
    "Kinfold is the shared money app for couples and households: joint goals, fair bill splitting and one calm view of everything.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} antialiased`}>
      <body className="flex min-h-svh flex-col overflow-x-clip">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <DevOverlay />
        <Toaster position="bottom-center" richColors />
      </body>
    </html>
  )
}

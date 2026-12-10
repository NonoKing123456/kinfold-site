import type { Metadata } from "next"
import { ClockIcon, MailIcon, MapPinIcon } from "lucide-react"
import { Container, PageHero } from "@/components/kit"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = { title: "Contact" }

const INFO = [
  { icon: MailIcon, t: "Email", d: "hello@kinfold.example" },
  { icon: ClockIcon, t: "Response time", d: "Within one working day" },
  { icon: MapPinIcon, t: "Studio", d: "12 Canal Walk, Bristol, UK" },
]

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Say hello. We actually read every message." />
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.7fr]">
        <Reveal>
          <ul className="space-y-6">
            {INFO.map((i) => (
              <li key={i.t} className="flex gap-4">
                <span className="bg-secondary grid size-12 shrink-0 place-items-center rounded-2xl">
                  <i.icon className="size-5" />
                </span>
                <span>
                  <span className="text-muted-foreground block text-sm">{i.t}</span>
                  <span className="font-display text-lg font-semibold">{i.d}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="bg-peach mt-10 rounded-[1.75rem] p-7">
            <p className="font-display text-xl font-semibold">Looking for help with the app?</p>
            <p className="text-ink/70 mt-2">Most answers are in our help centre, and our in-app chat is open 8am–8pm, seven days a week.</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </Container>
    </>
  )
}

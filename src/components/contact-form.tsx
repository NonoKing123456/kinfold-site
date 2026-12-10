"use client"

import { useState } from "react"
import { toast } from "sonner"
import { CheckIcon, Loader2Icon } from "lucide-react"
import { btn, field } from "@/components/kit"
import { cn } from "cn"

const TOPICS = ["Getting started", "Billing", "Partnerships", "Press", "Something else"]

type Errors = Partial<Record<"name" | "email" | "message", string>>

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0])
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle")

  if (state === "sent") {
    return (
      <div className="bg-lime flex min-h-96 flex-col items-center justify-center rounded-[1.75rem] p-10 text-center">
        <span className="bg-ink text-lime grid size-14 place-items-center rounded-full">
          <CheckIcon className="size-7" />
        </span>
        <h2 className="font-display mt-6 text-3xl font-semibold tracking-tight">Message sent!</h2>
        <p className="text-ink/70 mt-2 max-w-xs">Thanks for reaching out. A real human will reply within one working day.</p>
        <button type="button" onClick={() => setState("idle")} className={cn(btn.base, btn.outline, "border-ink/25 mt-8")}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      noValidate
      className="bg-card/60 space-y-6 rounded-[1.75rem] border p-6 md:p-9"
      onSubmit={async (e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        const name = String(data.get("name") ?? "").trim()
        const email = String(data.get("email") ?? "").trim()
        const message = String(data.get("message") ?? "").trim()
        const next: Errors = {
          name: name ? undefined : "Please tell us your name",
          email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? undefined : "Enter a valid email address",
          message: message.length >= 10 ? undefined : "A few more words, please (10+ characters)",
        }
        setErrors(next)
        const firstError = (["name", "email", "message"] as const).find((k) => next[k])
        if (firstError) {
          document.getElementById(`cf-${firstError}`)?.focus()
          return
        }
        setState("sending")
        await new Promise((r) => setTimeout(r, 1000)) // demo: the static build has no backend
        setState("sent")
        toast.success("Message sent", { description: `We'll reply to ${email}.` })
      }}
    >
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">What can we help with?</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label
              key={t}
              className={cn(
                "has-focus-visible:ring-ring/20 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-focus-visible:ring-4",
                topic === t ? "border-ink bg-ink text-white" : "hover:border-foreground/40",
              )}
            >
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="cf-name" label="Your name" error={errors.name}>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            placeholder="Alex Morgan"
            className={field}
            aria-invalid={!!errors.name}
            aria-describedby="cf-name-err"
            onChange={() => setErrors((e) => ({ ...e, name: undefined }))}
          />
        </Field>
        <Field id="cf-email" label="Email" error={errors.email}>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@example.com"
            className={field}
            aria-invalid={!!errors.email}
            aria-describedby="cf-email-err"
            onChange={() => setErrors((e) => ({ ...e, email: undefined }))}
          />
        </Field>
      </div>

      <Field id="cf-message" label="Message" error={errors.message}>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          placeholder="Tell us a little about your household…"
          className={cn(field, "resize-none")}
          aria-invalid={!!errors.message}
          aria-describedby="cf-message-err"
          onChange={() => setErrors((e) => ({ ...e, message: undefined }))}
        />
      </Field>

      <button type="submit" disabled={state === "sending"} className={cn(btn.base, btn.primary, "w-full sm:w-auto")}>
        {state === "sending" ? (
          <>
            <Loader2Icon className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      {children}
      <p
        id={`${id}-err`}
        role={error ? "alert" : undefined}
        className={cn("text-destructive mt-1.5 min-h-5 text-sm", !error && "invisible")}
      >
        {error || "–"}
      </p>
    </div>
  )
}

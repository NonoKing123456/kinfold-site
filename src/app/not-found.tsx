import { ButtonLink, Container } from "@/components/kit"

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start py-28">
      <p className="font-display text-lime text-[8rem] leading-none font-semibold tracking-[-0.06em] [-webkit-text-stroke:2px_var(--color-ink)]">
        404
      </p>
      <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight">This page went halves on nothing.</h1>
      <p className="text-muted-foreground mt-3 text-lg">We couldn&apos;t find what you were looking for.</p>
      <ButtonLink href="/" arrow className="mt-8">
        Back home
      </ButtonLink>
    </Container>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { Container, PageHero } from "@/components/kit"
import { Reveal } from "@/components/reveal"
import { POSTS } from "@/lib/posts"
import { Cover, Meta } from "@/components/blog-ui"

export const metadata: Metadata = { title: "Journal" }

export default function BlogPage() {
  const [featured, ...rest] = POSTS
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes on money, love and living together."
        sub="Practical guides from our money coaches and the people building Kinfold."
      />
      <Container>
        <Reveal>
          <Link href={`/blog/${featured.slug}/`} className="group bg-card grid overflow-hidden rounded-[2rem] border md:grid-cols-2">
            <Cover bg={featured.bg} title={featured.category} className="aspect-[16/10] md:aspect-auto" big />
            <div className="flex flex-col p-8 md:p-12">
              <Meta post={featured} />
              <h2 className="font-display mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance group-hover:underline md:text-4xl">
                {featured.title}
              </h2>
              <p className="text-muted-foreground mt-4 text-lg">{featured.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold">
                Read article{" "}
                <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <Link href={`/blog/${p.slug}/`} className="group bg-card block h-full overflow-hidden rounded-[2rem] border">
                <Cover bg={p.bg} title={p.category} className="aspect-[16/9]" />
                <div className="p-8">
                  <Meta post={p} />
                  <h2 className="font-display mt-3 text-2xl leading-[1.12] font-semibold tracking-tight text-balance group-hover:underline">
                    {p.title}
                  </h2>
                  <p className="text-muted-foreground mt-3">{p.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"
import { Container, CtaBand } from "@/components/kit"
import { Reveal } from "@/components/reveal"
import { POSTS } from "@/lib/posts"
import { Cover, Meta } from "@/components/blog-ui"

export const dynamicParams = false

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const post = POSTS.find((p) => p.slug === slug)
  return post ? { title: post.title, description: post.excerpt } : {}
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params
  const post = POSTS.find((p) => p.slug === slug)
  if (!post) notFound()
  const more = POSTS.filter((p) => p.slug !== slug)

  return (
    <>
      <article className="pt-10 md:pt-16">
        <Container className="max-w-3xl">
          <Link href="/blog/" className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium">
            <ArrowLeftIcon className="size-4" /> All articles
          </Link>
          <Reveal className="mt-8">
            <Meta post={post} />
            <h1 className="font-display mt-5 text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance md:text-6xl">
              {post.title}
            </h1>
            <p className="text-muted-foreground mt-6 text-xl text-pretty">{post.excerpt}</p>
            <p className="mt-6 text-sm">
              By <b>{post.author}</b>
            </p>
          </Reveal>
        </Container>
        <Container className="mt-10 max-w-5xl">
          <Reveal>
            <Cover bg={post.bg} title={post.category} className="aspect-[21/9] rounded-[2rem]" big />
          </Reveal>
        </Container>
        <Container className="mt-14 max-w-2xl">
          <div className="space-y-6 text-[1.075rem] leading-[1.75]">
            {post.body.map((b, i) =>
              "p" in b ? (
                <p key={i}>{b.p}</p>
              ) : "h2" in b ? (
                <h2 key={i} className="font-display pt-6 text-3xl leading-tight font-semibold tracking-[-0.02em]">
                  {b.h2}
                </h2>
              ) : "quote" in b ? (
                <blockquote
                  key={i}
                  className="border-lime font-display my-10 border-l-4 pl-6 text-2xl leading-snug font-medium tracking-tight"
                >
                  {b.quote}
                </blockquote>
              ) : (
                <ul key={i} className="space-y-3">
                  {b.ul.map((li) => (
                    <li key={li} className="flex gap-3">
                      <span className="bg-primary mt-[0.7em] size-2 shrink-0 rounded-full" />
                      {li}
                    </li>
                  ))}
                </ul>
              ),
            )}
          </div>
        </Container>
      </article>

      <section className="mt-24">
        <Container>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {more.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="group bg-card flex gap-5 rounded-[1.5rem] border p-4">
                <Cover bg={p.bg} title="" className="aspect-square w-28 shrink-0 rounded-2xl" />
                <div className="py-1">
                  <p className="text-muted-foreground text-sm">{p.category}</p>
                  <p className="font-display mt-1 text-lg leading-snug font-semibold group-hover:underline">{p.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <div className="mt-24">
        <CtaBand />
      </div>
    </>
  )
}

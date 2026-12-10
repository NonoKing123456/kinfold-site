import { POSTS, formatDate } from "@/lib/posts"
import { cn } from "cn"

export function Meta({ post }: { post: (typeof POSTS)[number] }) {
  return (
    <p className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <span className="bg-secondary text-foreground rounded-full px-2.5 py-0.5 font-medium">{post.category}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>· {post.minutes} min read</span>
    </p>
  )
}

/** Generated cover art: overlapping circles in the post's colour. */
export function Cover({ bg, title, className, big }: { bg: string; title: string; className?: string; big?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden", bg, className)}>
      <div className="bg-background/35 absolute -bottom-1/4 -left-[10%] aspect-square w-3/5 rounded-full" />
      <div className="bg-ink/90 absolute top-[12%] right-[8%] aspect-square w-1/3 rounded-full mix-blend-multiply" />
      <div className="bg-background/60 absolute right-[26%] bottom-[18%] aspect-square w-1/5 rounded-full" />
      <span className={cn("font-display text-ink absolute bottom-5 left-6 font-semibold tracking-tight", big ? "text-4xl" : "text-2xl")}>
        {title}
      </span>
    </div>
  )
}

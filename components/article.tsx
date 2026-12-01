import type React from "react"
import { Mark } from "@/components/art"
import { pages } from "@/lib/pages"

// Shell for the content pages: the Kitchen Table header, a readable text column and a way back to the table.
export function Article({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 md:px-10">
        <a href="/" className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
          <Mark className="h-11 w-11" />
          SocialSpace
        </a>
        <a href="/" className="kt-btn kt-btn-primary">
          Open a room
        </a>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20 md:px-10">
        <article>
          <h1 className="mt-8 font-display text-[36px] font-semibold leading-[1.15] tracking-tight sm:text-[48px]">
            {title}
          </h1>
          <p className="mt-5 text-[19px] leading-relaxed text-mute">{intro}</p>
          <div className="kt-article mt-10">{children}</div>

          <div className="kt-panel mt-14 p-6 sm:p-8">
            <p className="font-display text-[26px] font-semibold tracking-tight">Pull up a chair</p>
            <p className="mt-2 text-[17px] leading-relaxed text-mute">
              Free, no account, nothing to install. Pick two names, send the link, and you are at the same table.
            </p>
            <a href="/" className="kt-btn kt-btn-primary mt-6">
              Open a room
            </a>
          </div>
        </article>
      </main>

      <footer className="border-t-2 border-ink px-5 py-6 text-[15px] text-mute md:px-10">
        <nav aria-label="Guides" className="mx-auto flex max-w-3xl flex-wrap gap-x-6 gap-y-2">
          <a href="/" className="underline underline-offset-4 hover:text-ink">
            SocialSpace home
          </a>
          {pages.map((p) => (
            <a key={p.href} href={p.href} className="underline underline-offset-4 hover:text-ink">
              {p.title}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  )
}

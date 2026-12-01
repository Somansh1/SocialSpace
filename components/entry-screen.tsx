"use client"

import { useEffect, useRef, useState } from "react"
import { Link2, Shuffle, Check } from "lucide-react"
import { Mark, TableScene } from "@/components/art"
import { play } from "@/lib/sounds"
import { buildInviteUrl, generateId, normalizeId, readInvite } from "@/lib/ids"
import { faq, faqJsonLd } from "@/lib/faq"
import { pages } from "@/lib/pages"

export function EntryScreen({ onJoin }: { onJoin: (me: string, friend: string) => void }) {
  const [me, setMe] = useState("")
  const [friend, setFriend] = useState("")
  const [fromInvite, setFromInvite] = useState(false)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)
  const friendRef = useRef<HTMLInputElement>(null)

  // generated in an effect so server and client markup match
  useEffect(() => {
    const invite = readInvite(window.location.search)
    if (invite) {
      setMe(invite.me)
      setFriend(invite.friend)
      setFromInvite(true)
    } else {
      setMe(generateId())
      setFriend(generateId())
    }
  }, [])

  useEffect(() => {
    if (error) play("error")
  }, [error])

  const myId = normalizeId(me)
  const friendId = normalizeId(friend)

  const validate = () => {
    if (!myId) return "Write your name in the first blank."
    if (!friendId) return "Write who you are meeting in the second blank."
    if (myId === friendId) return "The two blanks need different names, or you would be meeting yourself."
    return ""
  }

  const join = (e: React.FormEvent) => {
    e.preventDefault()
    const problem = validate()
    setError(problem)
    if (!problem) onJoin(myId, friendId)
  }

  const copyInvite = async () => {
    const problem = validate()
    setError(problem)
    if (problem) return
    const url = buildInviteUrl(window.location.origin, myId, friendId)
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      window.prompt("Copy this invite link and send it to your friend:", url)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const shuffle = () => {
    setMe(generateId())
    setFriend(generateId())
    setFromInvite(false)
  }

  // a little under 1ch per character: the blanks are set in italic Fraunces, which is narrower than the 0 that ch measures
  const blank = (value: string) => ({ width: `${Math.max(value.length, 8) * 0.82 + 2}ch`, maxWidth: "100%" })

  return (
    <>
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col justify-center gap-8 px-5 py-8 md:px-10 lg:flex-row lg:items-center lg:gap-14">
      <form onSubmit={join} className="w-full lg:w-[52%]" noValidate>
        <h1 className="mb-6">
          <span className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
            <Mark className="h-11 w-11" />
            SocialSpace
          </span>
          <span className="sr-only">: </span>
          <span className="mt-2 block text-[17px] font-semibold text-mute">
            Free video call, chat and drawing for two. No sign-up.
          </span>
        </h1>
        <p className="font-display text-[32px] font-semibold leading-[1.4] tracking-tight sm:text-[44px] sm:leading-[1.35]">
          I&apos;m{" "}
          <input
            id="me"
            aria-label="Your name"
            value={me}
            onChange={(e) => setMe(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !friendId) {
                e.preventDefault()
                friendRef.current?.focus()
              }
            }}
            className="kt-blank border-you text-you-ink"
            style={blank(me)}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-describedby="entry-help"
          />{" "}
          and I&apos;m meeting{" "}
          <input
            id="friend"
            aria-label="Your friend's name"
            ref={friendRef}
            value={friend}
            onChange={(e) => {
              setFriend(e.target.value)
              setFromInvite(false)
            }}
            className="kt-blank border-friend text-friend-ink"
            style={blank(friend)}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-describedby="entry-help"
          />
          .
        </p>

        <p id="entry-help" className="mt-5 max-w-prose text-[17px] leading-relaxed text-mute">
          {fromInvite
            ? "Your friend sent you here, so both names are already filled in. Pull up a chair and they will see you sit down."
            : "Those are the names you meet under. Copy the invite link and send it to your friend; it fills in both blanks for them. Then you both pull up a chair."}
        </p>

        {error && (
          <p role="alert" className="mt-4 rounded-[6px] border-2 border-danger bg-surface px-3 py-2 text-[15px] font-semibold text-danger">
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="submit" className="kt-btn kt-btn-primary">
            Pull up a chair
          </button>
          <button type="button" onClick={copyInvite} className="kt-btn">
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
            {copied ? "Link copied" : "Copy invite link"}
          </button>
          <button type="button" onClick={shuffle} className="kt-btn kt-btn-sm border-transparent bg-transparent shadow-none underline underline-offset-4">
            <Shuffle className="h-4 w-4" aria-hidden />
            New names
          </button>
        </div>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Invite link copied to the clipboard" : ""}
        </span>
      </form>

      <div className="w-full max-w-[520px] self-center lg:w-[48%]">
        <TableScene className="h-auto w-full" />
        <p className="mt-2 text-center text-sm text-mute">One chair is yours. The other waits for them.</p>
      </div>
    </main>

    <section aria-labelledby="about-heading" className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-10">
      <h2 id="about-heading" className="font-display text-[28px] font-semibold tracking-tight sm:text-[34px]">
        A room for two, without the accounts
      </h2>
      <p className="mt-4 max-w-prose text-[17px] leading-relaxed text-mute">
        SocialSpace is a free web page where two people meet. Nobody signs up or installs anything: you pick two names,
        send the invite link, and you are both at the same table. It works in any modern browser, on a phone or a
        computer.
      </p>

      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {features.map((f) => (
          <li key={f.title} className="kt-panel p-5">
            <h3 className="font-display text-xl font-semibold">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-mute">{f.text}</p>
          </li>
        ))}
      </ul>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
      <h2 className="mt-16 font-display text-[28px] font-semibold tracking-tight sm:text-[34px]">Questions</h2>
      <div className="mt-6 max-w-3xl space-y-3">
        {faq.map(({ q, a }) => (
          <details key={q} className="kt-panel group px-5 py-4">
            <summary className="flex min-h-[28px] cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
              <h3>{q}</h3>
              <span aria-hidden className="font-display text-2xl leading-none transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-mute">{a}</p>
          </details>
        ))}
      </div>

      <nav aria-label="Guides" className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-mute">
        {pages.map((p) => (
          <a key={p.href} href={p.href} className="underline underline-offset-4 hover:text-ink">
            {p.title}
          </a>
        ))}
      </nav>
    </section>
    </>
  )
}

const features = [
  {
    title: "Call without an account",
    text: "Voice or video, straight between your two browsers over WebRTC. The sound and picture never pass through our server.",
  },
  {
    title: "Draw on one sheet",
    text: "A shared drawing sheet that lines up on any screen size, so a doodle on a phone lands in the same place on a laptop.",
  },
  {
    title: "Watch a video together",
    text: "Paste a direct video link and it plays in step for both of you. YouTube and other sites open for both, each with its own controls.",
  },
]

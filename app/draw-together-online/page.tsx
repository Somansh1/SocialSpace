import type { Metadata } from "next"
import { Article } from "@/components/article"

const title = "Draw together online while you video call"
const description =
  "A shared drawing sheet for two people, with a voice or video call alongside. Free, no account, works on phones and computers."

export const metadata: Metadata = {
  title: `${title} | SocialSpace`,
  description,
  alternates: { canonical: "/draw-together-online" },
  openGraph: { title, description, type: "article", siteName: "SocialSpace" },
}

export default function Page() {
  return (
    <Article
      title="Draw together online, and talk while you do"
      intro="Online whiteboards let you draw together but leave the talking to another app. Call apps let you talk but have nowhere to doodle. SocialSpace puts a shared drawing sheet and a call in the same room for two people."
    >
      <h2>How the drawing sheet works</h2>
      <ul>
        <li>
          <strong>One sheet, two pens.</strong> Every line you draw appears on your friend&rsquo;s screen as you draw it,
          and theirs on yours.
        </li>
        <li>
          <strong>Same picture on any screen.</strong> The sheet has a fixed shape, so a line drawn on a phone lands in
          the same spot on a laptop.
        </li>
        <li>
          <strong>Your colour, their colour.</strong> Your own pen is tomato red and your friend&rsquo;s is teal, so you
          can always tell who drew what. There is also black ink, mustard and green, and a pen-size slider.
        </li>
        <li>
          <strong>Draw on a picture.</strong> Drop in a photo from your device and the sheet takes its shape, so you can
          both scribble on a map, a floor plan or a selfie.
        </li>
        <li>
          <strong>Clear for both.</strong> One button wipes the sheet on both screens when you want a fresh page.
        </li>
      </ul>

      <h2>Keep the call going</h2>
      <p>
        Start a voice or video call first, then switch to the drawing sheet. The call keeps running in a small strip at
        the top while you draw, and the chat is a tap away. Switching between drawing, watching and chatting never drops
        the call or wipes the sheet.
      </p>

      <h2>Games to play on it</h2>
      <ul>
        <li>
          <strong>Pictionary.</strong> One of you thinks of a word and draws it; the other guesses out loud.
        </li>
        <li>
          <strong>Blind portraits.</strong> Draw each other without looking at the sheet, only at the video. Then look.
        </li>
        <li>
          <strong>Exquisite corpse.</strong> Take turns adding to one creature: one draws a head, the other a body, the
          first adds legs.
        </li>
        <li>
          <strong>Describe and draw.</strong> One person describes a photo the other can&rsquo;t see. The other draws it.
          Compare at the end.
        </li>
        <li>
          <strong>Plan something.</strong> Drop in a map or a screenshot of a room and mark it up together.
        </li>
      </ul>

      <h2>What gets saved</h2>
      <p>
        Nothing. Strokes travel through a small relay that passes them to your friend and keeps no copy. The drawing
        exists only while you are both in the room, so take a screenshot of anything you want to keep.
      </p>
      <p>
        More ideas for an evening together: <a href="/long-distance-date-ideas">long-distance date ideas</a>.
      </p>
    </Article>
  )
}

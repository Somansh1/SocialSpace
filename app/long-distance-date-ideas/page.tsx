import type { Metadata } from "next"
import { Article } from "@/components/article"

const title = "Long-distance date ideas for a video call"
const description =
  "Twelve things to do together on a video call when you live apart: games, films, cooking, drawing and slow evenings. Most need nothing but a browser."

export const metadata: Metadata = {
  title: `${title} | SocialSpace`,
  description,
  alternates: { canonical: "/long-distance-date-ideas" },
  openGraph: { title, description, type: "article", siteName: "SocialSpace" },
}

export default function Page() {
  return (
    <Article
      title="Long-distance date ideas for when you're on a call"
      intro="Talking every night is lovely until you run out of news. These are things to do together, not just say, when there is a screen between you. Most work in any call app; a few use the drawing sheet and watch-together in SocialSpace."
    >
      <h2>Make something</h2>
      <ol>
        <li>
          <strong>Cook the same dish.</strong> Pick a recipe, shop separately, and cook it side by side on video. Eat
          together at the end.
        </li>
        <li>
          <strong>Draw each other.</strong> Open a <a href="/draw-together-online">shared drawing sheet</a> and do
          portraits from the video, or play Pictionary with words you write for each other.
        </li>
        <li>
          <strong>Build the same Lego set or jigsaw.</strong> Buy two copies and race, or work at the same pace and
          compare.
        </li>
        <li>
          <strong>Write a story together.</strong> Take turns writing one sentence each in the chat until it ends.
        </li>
      </ol>

      <h2>Watch or listen</h2>
      <ol start={5}>
        <li>
          <strong>Watch a film together.</strong> Plenty of old films are free to download as .mp4 from the Internet
          Archive. Paste the direct link into SocialSpace&rsquo;s watch-together and it plays in step for both of you.
        </li>
        <li>
          <strong>Read aloud.</strong> Take turns reading a chapter of the same book. It is a calm way to end the day.
        </li>
        <li>
          <strong>Swap songs.</strong> Each brings five songs with a story behind them and plays them for the other.
        </li>
        <li>
          <strong>Watch the same sky.</strong> If you share a time zone, go outside at the same moment and look for the
          same moon or the same planet.
        </li>
      </ol>

      <h2>Play</h2>
      <ol start={9}>
        <li>
          <strong>Thirty-six questions.</strong> The well-known set of questions that gets more personal as it goes.
          Answer three a night.
        </li>
        <li>
          <strong>Twenty questions or charades.</strong> Old games, still good on video.
        </li>
        <li>
          <strong>Plan a trip on a map.</strong> Drop a map onto the drawing sheet and circle the places you would go
          when you next see each other.
        </li>
        <li>
          <strong>Just be there.</strong> Work, study or read in silence with the call open. It is the closest thing to
          sitting in the same room.
        </li>
      </ol>

      <h2>A room for two, without the setup</h2>
      <p>
        SocialSpace puts a call, a chat, a drawing sheet and watch-together in one browser page. There are no accounts:
        you send an invite link, your partner opens it, and you are at the same table.{" "}
        <a href="/free-video-call-no-signup">Here is how the call works</a>.
      </p>
    </Article>
  )
}

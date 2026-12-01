import type { Metadata } from "next"
import { Article } from "@/components/article"

const title = "SocialSpace vs Teleparty, Watch2Gether and Discord"
const description =
  "An honest comparison of ways for two people to talk, draw and watch together online, including when another tool is the better pick."

export const metadata: Metadata = {
  title: `${title} | SocialSpace`,
  description,
  alternates: { canonical: "/alternatives" },
  openGraph: { title, description, type: "article", siteName: "SocialSpace" },
}

export default function Page() {
  return (
    <Article
      title="SocialSpace and the alternatives"
      intro="SocialSpace does one small thing: a private room for two people with a call, a chat, a drawing sheet and watch-together, and no accounts. That is not always what you need. Here is how it compares, including when to use something else."
    >
      <h2>The short version</h2>
      <ul>
        <li>
          <strong>Watching Netflix, Disney+ or Prime together:</strong> use Teleparty. SocialSpace can&rsquo;t sync
          streaming services.
        </li>
        <li>
          <strong>Watching YouTube in sync with a group:</strong> use Watch2Gether.
        </li>
        <li>
          <strong>An ongoing group with friends:</strong> Discord.
        </li>
        <li>
          <strong>Two people, call plus drawing plus a video, nothing to install or sign up for:</strong> SocialSpace.
        </li>
      </ul>

      <h2>Teleparty</h2>
      <p>
        Teleparty syncs playback on streaming services such as Netflix. Everyone installs its browser extension or app,
        and each person needs access to an account on the streaming service you are watching. Its strength is exactly
        what SocialSpace lacks: real sync for streaming services.
      </p>
      <p>
        <strong>Pick SocialSpace instead</strong> if you want to talk on video and draw while you watch, and the video is
        a direct file you can link to.
      </p>

      <h2>Watch2Gether</h2>
      <p>
        Watch2Gether is a website where you open a room and watch YouTube and other sites in sync, without an account.
        It handles groups and keeps YouTube in step, which SocialSpace doesn&rsquo;t: in SocialSpace, YouTube links open
        for both of you but each person controls their own player.
      </p>
      <p>
        <strong>Pick SocialSpace instead</strong> if you want a proper video call and a drawing sheet in the same place,
        for just the two of you.
      </p>

      <h2>Discord</h2>
      <p>
        Discord is a full community app with servers, voice channels, screen sharing and activities. It is great for a
        group that meets often. Everyone needs an account, and it is a lot of app for one evening with one person.
      </p>
      <p>
        <strong>Pick SocialSpace instead</strong> if you want to send one link and be talking a minute later, with no
        sign-up on either side.
      </p>

      <h2>Online whiteboards</h2>
      <p>
        Tools like Excalidraw and tldraw are excellent free whiteboards, with far more drawing tools than SocialSpace.
        They don&rsquo;t include a call, so you run one alongside.
      </p>
      <p>
        <strong>Pick SocialSpace instead</strong> if you want the doodling and the talking in one tab.
      </p>

      <h2>What SocialSpace can&rsquo;t do</h2>
      <ul>
        <li>Rooms are for two people only.</li>
        <li>Only direct .mp4, .webm and .ogg links stay in sync. No Netflix, and YouTube is not synced.</li>
        <li>
          There is no TURN server, so calls can fail on some strict work, school or mobile networks.
        </li>
        <li>Nothing is saved: chats and drawings disappear when you leave.</li>
      </ul>
      <p>
        If those limits are fine, <a href="/free-video-call-no-signup">here is how it works</a>, or{" "}
        <a href="/draw-together-online">see the drawing sheet</a>.
      </p>
    </Article>
  )
}

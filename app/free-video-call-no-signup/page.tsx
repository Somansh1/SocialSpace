import type { Metadata } from "next"
import { Article } from "@/components/article"

const title = "Free video call with no sign-up or download"
const description =
  "Video call one person from your browser with an invite link. No account, no app, no download. Calls go straight between the two browsers."

export const metadata: Metadata = {
  title: `${title} | SocialSpace`,
  description,
  alternates: { canonical: "/free-video-call-no-signup" },
  openGraph: { title, description, type: "article", siteName: "SocialSpace" },
}

export default function Page() {
  return (
    <Article
      title="A free video call with one person, no sign-up"
      intro="Most call apps want an account before you can say hello, and some want an app on both phones as well. SocialSpace is a web page: you send a link, your friend opens it, and you are talking."
    >
      <h2>How it works</h2>
      <ol>
        <li>
          <strong>Pick two names.</strong> <a href="/">Open SocialSpace</a> and you get two random names, something like{" "}
          <em>amber-toad-53</em> and <em>kind-tapir-65</em>. One is yours, one is your friend&rsquo;s. You can type your
          own instead.
        </li>
        <li>
          <strong>Send the invite link.</strong> Press <strong>Copy invite link</strong> and send it however you like. It
          fills in both names for your friend, the other way round.
        </li>
        <li>
          <strong>Pull up a chair.</strong> You both join the table. You see when your friend is waiting, here, or has
          left, and the Call button turns on once they are here.
        </li>
        <li>
          <strong>Call.</strong> Choose a voice or video call. Your browser asks for the camera and microphone. If there
          is no camera, the call carries on with sound only.
        </li>
      </ol>

      <h2>What you need</h2>
      <ul>
        <li>A recent browser on a phone or computer: Chrome, Safari, Firefox or Edge.</li>
        <li>Permission for the camera and microphone when the browser asks.</li>
        <li>Nothing else. No account, no email address, no app store.</li>
      </ul>

      <h2>What happens to your call</h2>
      <p>
        The sound and picture go straight from one browser to the other using WebRTC, the calling technology built into
        modern browsers. They do not pass through our server.
      </p>
      <p>
        To find each other, the two browsers trade a few short setup messages through a small relay. The relay also
        carries your chat and drawing strokes. It forwards each message to the other name and writes nothing down, so
        when you both leave there is nothing left to delete.
      </p>
      <p>
        The names work like a meeting point, not a password. The random ones are hard to guess, which is why the page
        suggests them.
      </p>

      <h2>When it might not connect</h2>
      <ul>
        <li>
          <strong>Strict networks.</strong> Some office, school and mobile networks block direct connections between
          devices. SocialSpace has no TURN server to route around that, so a call can fail there. Switching one person to
          another Wi-Fi or to mobile data usually fixes it.
        </li>
        <li>
          <strong>The first minute.</strong> The relay runs on free hosting that sleeps when idle. If nobody has used it
          for a while, the first connection can take up to a minute.
        </li>
      </ul>

      <h2>More than a call</h2>
      <p>The same room has a chat, a shared drawing sheet and a way to watch a video together:</p>
      <ul>
        <li>Draw on one sheet that lines up on any screen size.</li>
        <li>
          Paste a direct .mp4, .webm or .ogg link and it plays in step for both of you. YouTube, Twitch, Vimeo and
          Dailymotion links open for both, but each person controls their own player.
        </li>
      </ul>
    </Article>
  )
}

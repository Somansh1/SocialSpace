// Shown on the entry screen and repeated as FAQPage structured data in app/layout.tsx.
// Every answer is checked against server.js and the components; keep it that way.
export const faq = [
  {
    q: "Do I need an account?",
    a: "No. You type your name and your friend's, or open an invite link that fills both in. The names are just where you meet; nobody signs up or logs in.",
  },
  {
    q: "Can two people video call and draw together for free?",
    a: "Yes. SocialSpace has a voice or video call, a chat and a shared drawing sheet, all free. Calls connect straight between the two browsers over WebRTC. There is no TURN server, so a call can fail on some strict work or mobile networks.",
  },
  {
    q: "Can we watch a video together?",
    a: "Direct .mp4, .webm and .ogg links play in step for both of you, and one person holds the remote. YouTube, Twitch, Vimeo and Dailymotion links open for both of you, but each person controls their own player.",
  },
  {
    q: "Are my chats or drawings stored?",
    a: "No. The relay only passes messages between the two names and writes nothing down. The chat and the drawing exist only while you are both in the room.",
  },
  {
    q: "Why does it sometimes take a minute to connect?",
    a: "The relay runs on free hosting that sleeps when nobody is using it. The first connection can take up to a minute while it wakes up.",
  },
]

// FAQPage structured data, rendered only where the FAQ is shown.
export const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
}).replace(/</g, "\\u003c")

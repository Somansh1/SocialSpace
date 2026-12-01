import type React from "react"
import type { Metadata, Viewport } from "next"
import { Fraunces, DM_Sans } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { PWAInstaller } from "@/components/pwa-installer"
import { faq } from "@/lib/faq"

// Fraunces carries the headings and both people's names (italic); DM Sans is for everything you read or press.
const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK"],
  variable: "--font-display",
  display: "swap",
})
const text = DM_Sans({ subsets: ["latin"], variable: "--font-text", display: "swap" })

// Absolute URL used for the share image and canonical link. NEXT_PUBLIC_SITE_URL overrides it (for example on a fork);
// otherwise the live site is used, so a build without the variable never emits localhost URLs.
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://socialspace.somansh.in"
// A bare host such as "socialspace.example" is accepted too.
const siteUrl = /^https?:\/\//.test(rawSiteUrl) ? rawSiteUrl : `https://${rawSiteUrl}`

const description =
  "A free room for two, no sign-up. Video call, chat, draw on one sheet and watch videos together from one invite link."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SocialSpace: free video call, chat and draw for two",
  description,
  applicationName: "SocialSpace",
  alternates: { canonical: "/" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "SocialSpace" },
  openGraph: { type: "website", siteName: "SocialSpace", title: "SocialSpace, a table for two", description },
  twitter: { card: "summary_large_image", title: "SocialSpace, a table for two", description },
}

// Structured data for search engines and AI answers.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://socialspace.somansh.in/#website",
      url: "https://socialspace.somansh.in/",
      name: "SocialSpace",
      description,
      inLanguage: "en",
      publisher: { "@id": "https://www.somansh.in/#person" },
    },
    {
      "@type": "WebApplication",
      "@id": "https://socialspace.somansh.in/#app",
      name: "SocialSpace",
      url: "https://socialspace.somansh.in/",
      description,
      image: "https://socialspace.somansh.in/opengraph-image.png",
      applicationCategory: "CommunicationApplication",
      operatingSystem: "Any (web browser)",
      browserRequirements: "Requires JavaScript and WebRTC",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      isAccessibleForFree: true,
      featureList: ["Peer-to-peer video and voice calls", "Chat", "Shared drawing sheet", "Watch videos together", "No account needed"],
      author: { "@id": "https://www.somansh.in/#person" },
      isPartOf: { "@id": "https://socialspace.somansh.in/#website" },
    },
    {
      "@type": "Person",
      "@id": "https://www.somansh.in/#person",
      name: "Somansh Goel",
      url: "https://www.somansh.in/",
      sameAs: ["https://github.com/Somansh1"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://socialspace.somansh.in/#faq",
      mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
}

// Zoom stays enabled on purpose.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4EDE0",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <PWAInstaller />
        {children}
        <Toaster />
      </body>
    </html>
  )
}

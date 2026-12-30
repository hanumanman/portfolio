import type { Metadata, Viewport } from "next"
import "./globals.css"
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  title: "Hoang Nguyen's Portfolio",
  description:
    "Welcome to my portfolio! I'm a full-stack developer with a passion for programming.",
  keywords:
    "Hoang Nguyen, portfolio, full-stack developer, web developer, javascript, typescript, react, next.js, node.js",
  authors: [{ name: "Hoang Nguyen", url: "https://hoang-resume.vercel.app" }],
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/background.jpg" fetchPriority="high" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Hoang Nguyen",
              url: "https://hoang-resume.vercel.app",
              jobTitle: "Full-Stack Developer",
              knowsAbout: [
                "web development",
                "javascript",
                "typescript",
                "react",
                "next.js",
                "node.js",
              ],
              sameAs: ["https://github.com/hanumanman"],
            }),
          }}
        />
      </head>
      <body>
        {children}

        <SpeedInsights />
      </body>
    </html>
  )
}

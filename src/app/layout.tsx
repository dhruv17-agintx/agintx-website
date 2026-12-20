import type { Metadata } from "next";
import "@fontsource-variable/dm-sans/standard.css";
import "@fontsource/dm-mono/400.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "AgintX — AI Agents Platform",
    template: "%s | AgintX",
  },
  description:
    "Deploy a swarm of AI agents to work across your existing tools. You decide what each agent can do and when it needs your approval.",
  keywords: [
    "AI agents platform",
    "enterprise AI",
    "AI workflow automation",
    "multi-agent orchestration",
    "AgintX",
  ],
  openGraph: {
    siteName: "AgintX",
    type: "website",
    url: "https://agintx.com",
    title: "AgintX — AI Agents Platform",
    description:
      "Deploy a swarm of AI agents to work across your existing tools. You decide what each agent can do and when it needs your approval.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgintX — AI Agents Platform",
    description:
      "Deploy a swarm of AI agents to work across your existing tools. You decide what each agent can do and when it needs your approval.",
  },
  metadataBase: new URL("https://agintx.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link
          rel="preload"
          href="/fonts/MonaSans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

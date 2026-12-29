import type { Metadata } from "next"
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google"
import { BookingProvider } from "@/components/Booking"
import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { Motion } from "@/components/motion/Motion"
import "./globals.css"

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" })
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: { default: "AIToken.RWA.win | The World's First AI Compute Token Exchange", template: "%s | AIToken.RWA.win" },
  description: "The global exchange for AI Compute Tokens, GPU infrastructure, AI models and tokenized compute rights. Buy, list, trade, partner and distribute through one global marketplace.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){document.documentElement.classList.add('motion')}}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-text">
        <Motion />
        <BookingProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </BookingProvider>
      </body>
    </html>
  )
}

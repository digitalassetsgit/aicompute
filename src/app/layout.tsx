import type { Metadata } from "next"
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google"
import { BookingProvider } from "@/components/Booking"
import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import "./globals.css"

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" })
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: { default: "AI Compute | AI compute capacity and model access", template: "%s | AI Compute" },
  description:
    "AI Compute explains the AI Compute Token, the AI inference capacity it relates to, and the Developer API for model access.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-bg text-text">
        <BookingProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </BookingProvider>
      </body>
    </html>
  )
}

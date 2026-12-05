export const SITE_NAME = "AI Compute"
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
export const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_URL || "http://18.218.145.177:5173/login"
export const REGISTER_URL = process.env.NEXT_PUBLIC_REGISTER_URL || "http://18.218.145.177:5173/register"
export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/mike-digitalassetscapital/30min"
export const DAC_URL = "https://digitalassetscapital.ai"
export const RWA_URL = "https://rwa.win"

export type NavLink = { label: string; href: string; note?: string }

export const TOKEN_LINKS: NavLink[] = [
  { label: "What the token represents", href: "/#token", note: "The AI Compute Token in plain English" },
  { label: "Compute capacity", href: "/#capacity", note: "The GPU inference capacity behind it" },
  { label: "How it works", href: "/#how", note: "Measurement and how holders would use it" },
  { label: "Terms and holder rights", href: "/#terms", note: "To be confirmed before launch" },
]

export const DEV_LINKS: NavLink[] = [
  { label: "Model Catalog", href: "/developers/models", note: "Browse models and per token rates" },
  { label: "API Docs", href: "/developers/docs", note: "Quickstart, requests and responses" },
  { label: "Usage Dashboard", href: "/developers/dashboard", note: "Model token usage and spend" },
]

export const RESOURCES: NavLink[] = [
  { label: "FAQ", href: "/#faq" },
  { label: "AI Compute Token vs model tokens", href: "/#compare" },
  { label: "Developer API overview", href: "/developers" },
]

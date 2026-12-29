import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AIToken.RWA.win",
    short_name: "AIToken.RWA.win",
    description: "The World's First AI Compute Token Exchange. One Global Exchange. All AI Compute Tokens.",
    start_url: "/",
    display: "browser",
    background_color: "#07080A",
    theme_color: "#07080A",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }
}

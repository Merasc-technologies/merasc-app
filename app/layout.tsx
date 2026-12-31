import type { Metadata } from "next"
import { DM_Sans, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Merasc Technologies OÜ — European E-Commerce & Applied AI",
  description:
    "Merasc Technologies OÜ (Estonia, Reg. 17475747) operates specialized European and US direct-to-consumer e-commerce brands alongside an applied AI and software engineering lab.",
  icons: {
    icon: "/merasc-kare-siyah-removebg.png",
    shortcut: "/merasc-kare-siyah-removebg.png",
    apple: "/merasc-kare-siyah-removebg.png",
  },
}

const jakartaHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "scroll-smooth font-sans antialiased",
        fontMono.variable,
        dmSans.variable,
        jakartaHeading.variable
      )}
    >
      <body className="min-h-screen bg-[#F8F9FA] text-slate-900">
        <ThemeProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}

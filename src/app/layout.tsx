import type { Metadata, Viewport } from "next";
import { ROSE_ROMANCE_CONFIG } from "@/data/roseRomanceConfig";
import "./globals.css";

const [partnerOne, partnerTwo] = ROSE_ROMANCE_CONFIG.coupleNames;
const isEngagement = ROSE_ROMANCE_CONFIG.occasion === "engagement";
const siteUrl = "https://kodexlk-invitations-eranga-rashmi.vercel.app";
const title = `${partnerOne} & ${partnerTwo} — ${isEngagement ? "Engagement" : "Wedding"} Invitation`;
const description = `You are warmly invited to the ${isEngagement ? "Engagement Ceremony" : "wedding celebration"} of ${partnerOne} & ${partnerTwo} on ${ROSE_ROMANCE_CONFIG.timeLabel}${ROSE_ROMANCE_CONFIG.venue ? ` at ${ROSE_ROMANCE_CONFIG.venue}` : ""}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    images: [
      {
        url: "/rose-romance/seo.webp",
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/rose-romance/seo.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FCF5F6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Great+Vibes&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[#FCF5F6] text-[#4A1525]"
        style={{ background: "#FCF5F6", color: "#4A1525" }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

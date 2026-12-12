import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Yayago: Find a trusted yaya", template: "%s · Yayago" },
  description:
    "Find, compare and book trusted yayas and babysitters near you in Cebu. Verified IDs, NBI and barangay clearances, real reviews.",
  applicationName: "Yayago",
  appleWebApp: { capable: true, title: "Yayago", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#04607e" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1a33" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set by /theme-init.js before React loads, so React must not compare it.
    <html
      lang="en"
      className={`${jakarta.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Blocking on purpose: applies a pinned light/dark theme before first paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="font-sans">
        <div className="bg-surface shadow-brand-700/5 relative mx-auto min-h-dvh max-w-md shadow-xl">
          {children}
        </div>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}

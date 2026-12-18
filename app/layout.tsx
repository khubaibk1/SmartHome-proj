import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/unbounded";
import "./globals.css";

export const metadata: Metadata = {
  title: "Techinhouse — Smart house systems",
  description: "Explore smart living through lighting, climate, cinema and security.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}<Script src="/guard.js" strategy="beforeInteractive" /></body></html>;
}

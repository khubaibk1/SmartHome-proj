import type { Metadata } from "next";
import "@fontsource-variable/unbounded";
import "./globals.css";

export const metadata: Metadata = {
  title: "Techinhouse — Smart house systems",
  description: "Explore smart living through lighting, climate, cinema and security.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

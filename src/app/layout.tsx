import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "MiMo DeFi Hub — Xiaomi MiMo Ecosystem", description: "DeFi dashboard for Xiaomi ecosystem. Stake MiMo tokens, yield farming, device rewards." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
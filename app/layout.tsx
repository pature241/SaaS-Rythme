import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/lib/providers";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = { title: "Rythme — Organise ta journée", description: "Organise ta journée. Coche. Progresse.", manifest: "/manifest.json" };
export const viewport: Viewport = { themeColor: "#0E0E10", width: "device-width", initialScale: 1 };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="fr" className="dark" suppressHydrationWarning><body className={inter.className}><Providers>{children}</Providers></body></html>;
}

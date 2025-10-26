import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SaaSForge - Decentralized SaaS Platform",
  description: "Build scalable, secure SaaS applications with Web3 infrastructure and seamless Web2-Web3 integration",
  keywords: ["SaaS", "Web3", "Abstract", "AGW", "Decentralized", "Blockchain"],
  authors: [{ name: "SaaSForge Team" }],
  openGraph: {
    title: "SaaSForge - Decentralized SaaS Platform",
    description: "Build scalable, secure SaaS applications with Web3 infrastructure",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

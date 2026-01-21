import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
const inter = Inter({
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Dating App-Find your match",
  description: "Modern dating app built with Next.js and TypeScript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}  antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

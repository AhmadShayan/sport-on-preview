import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sport-on-preview.vercel.app"),
  title: "Sport On · Clifton",
  description: "Sport On in Block 3, Clifton, Karachi — rated 4.4★ by 73 members.",
  openGraph: {
    title: "Sport On · Clifton",
    description: "Block 3, Clifton, Karachi's top-rated fitness destination. 73 members strong.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}

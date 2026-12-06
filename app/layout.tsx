import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WebLodge — We build web apps & SaaS products that scale",
  description:
    "Next.js and Node.js product development for funded startups and enterprises. Built for reliability, security, and scale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteNav from "./components/SiteNav";
import SiteFooter from "./components/SiteFooter";
import WorkCursor from "./components/WorkCursor";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Web Design Manchester | Web Design Agency | MadeByShape",
  description:
    "An award-winning web design agency in Manchester. MadeByShape create bespoke websites, branding, eCommerce and SEO for brands of all sizes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('weblodge-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
        {/* R56 Worker K: live's site-wide custom cursor (96px lime drag
            circle + 48px dot) — rendered once here so it exists on the
            home page and /work/ alike, as on live. */}
        <WorkCursor />
      </body>
    </html>
  );
}

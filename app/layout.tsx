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
        {/* R57 H: data-os set pre-paint (same inline script as theme)
            so the hero actions scoop gets live's Windows +11px /
            non-Windows +15/+17px offset with no hydration mismatch
            or flash. Detection: userAgentData.platform, then
            navigator.platform, then UA string. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('weblodge-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);}catch(e){}try{var ua=navigator.userAgent||'';var plat='';try{plat=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||'';}catch(e){}var win=/windows/i.test(plat)||/win32|win64|windows/i.test(ua);document.documentElement.setAttribute('data-os',win?'windows':'other');}catch(e){}})();`,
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

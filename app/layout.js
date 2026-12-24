// app/layout.js
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "../modules/home/Header";
import Footer from "../modules/home/Footer";
import { SITE_URL } from "../modules/home/site";
import { organizationSchema } from "../modules/home/organization-schema";
import StructuredData from "@/components/StructuredData";
import ChatWidget from "@/components/chat/ChatWidget";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Digitanotion | Cybersecurity & Tech Innovation Center in Nigeria",
    template: "%s | Digitanotion",
  },
  description:
    "Cybersecurity and tech innovation center in Awka, Nigeria. Website, app and software development, ethical hacking, cybersecurity operations and a tech academy.",
  // "./" resolves to each page's own address, so every page is its own canonical.
  alternates: { canonical: "./" },
  authors: [{ name: "Digitanotion Limited" }],
  creator: "Digitanotion Limited",
  publisher: "Digitanotion Limited",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "./",
    siteName: "Digitanotion",
  },
  twitter: { card: "summary_large_image", creator: "@digitanotion" },
  verification: {
    google: "E28D96DFA8E3B8DAAF69D8A373AE789D",
    other: { "msvalidate.01": "E28D96DFA8E3B8DAAF69D8A373AE789D" },
  },
  category: "technology",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-NG">
      <head>
        <meta charSet="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />

        {/* Favicon Links */}
        {/* Favicon Links - Updated with your actual logo */}
        {/* <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" /> */}
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />

        {/* Security Headers */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="referrer" content="origin-when-cross-origin" />

        {/* Structured Data */}
        <StructuredData data={organizationSchema} />

        {/* Google Analytics Script */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=UA-161445030-1"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'UA-161445030-1', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body
        className={`${poppins.variable} antialiased bg-white text-stone-950`}
      >
        <Header />
        <main className="pt-18" role="main">
          {children}
        </main>
        <Footer />
        <ChatWidget />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
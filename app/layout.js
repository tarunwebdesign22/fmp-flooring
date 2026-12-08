import { Poppins } from "next/font/google";
import Script from "next/script";
import InitialPageLoader from "@/components/InitialPageLoader";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { gateScript } from "@/lib/formGate";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "FMP Flooring",
  description: "FMP Flooring — quality flooring for every space",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full scroll-smooth antialiased`} suppressHydrationWarning>
      <head>
        {/* LeadConnector hosts the quote form really uses: iframe document, form_embed.js and its static assets */}
        <link rel="preconnect" href="https://api.leadconnectorhq.com" />
        <link rel="preconnect" href="https://link.msgsndr.com" />
        <link rel="preconnect" href="https://stcdn.leadconnectorhq.com" />
        <link rel="dns-prefetch" href="https://backend.leadconnectorhq.com" />
        <link rel="dns-prefetch" href="https://services.leadconnectorhq.com" />
        <link rel="dns-prefetch" href="https://widgets.leadconnectorhq.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="dns-prefetch" href="https://storage.googleapis.com" />
        {/* Hero-form loading gate: runs before the body is parsed; the overlay only shows when this adds html.fmp-gate */}
        <script id="fmp-form-gate" dangerouslySetInnerHTML={{ __html: gateScript }} />
        {/* Form embed script: download starts now; the gate script injects it as soon as <body> exists */}
        <link rel="preload" href="https://link.msgsndr.com/js/form_embed.js" as="script" />
        {/* No JavaScript: never cover the server-rendered content with a loader */}
        <noscript>
          <style>{".page-loader{display:none!important}"}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <InitialPageLoader />
        {children}
        <ScrollToTopButton />
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          strategy="afterInteractive"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6abac794e46af600dd568e85"
        />
      </body>
    </html>
  );
}

import "./globals.css";
import Script from "next/script";
import Providers from "./providers";
import { SITE, FACEBOOK_URL, TIKTOK_URL } from "@/lib/catalog";

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: "MJ Sports | Premium Cricket Gear from Sialkot, Pakistan", template: "%s | MJ Sports" },
  description: "MJ Sports — cricket bats, shoes, gloves, kit bags, caps and apparel crafted in Sialkot, Pakistan. Genuine replacement guarantee.",
  keywords: ["cricket bats Pakistan", "Sialkot cricket gear", "cricket equipment", "cricket gloves", "kit bags", "sports shoes"],
  authors: [{ name: "MJ Sports" }], creator: "MJ Sports", publisher: "MJ Sports",
  alternates: { canonical: "/" },
  openGraph: { title: "MJ Sports | Premium Cricket Gear", description: "Cricket gear crafted in Sialkot, Pakistan.", url: SITE, siteName: "MJ Sports", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MJ Sports cricket equipment" }], locale: "en_PK", type: "website" },
  twitter: { card: "summary_large_image", title: "MJ Sports | Premium Cricket Gear", description: "Cricket gear crafted in Sialkot, Pakistan.", images: ["/og-image.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};
export const viewport = { themeColor: "#F7F7F2", width: "device-width", initialScale: 1 };

const org = { "@context": "https://schema.org", "@type": "Organization", name: "MJ Sports", url: SITE, logo: SITE + "/og-image.jpg", sameAs: [FACEBOOK_URL, TIKTOK_URL], address: { "@type": "PostalAddress", addressLocality: "Sialkot", addressCountry: "PK" } };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600;700&family=Sora:wght@400;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-rv');try{if(sessionStorage.getItem('mj_intro'))document.documentElement.classList.add('no-intro')}catch(e){}" }} />
        <noscript><style>{".js-rv .rv{opacity:1!important;transform:none!important}.intro{display:none}"}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </head>
      <body>
        <Providers>{children}</Providers>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-WIJZGNQEDRL" strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">{"window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-WIJZGNQEDRL');"}</Script>
      </body>
    </html>
  );
}

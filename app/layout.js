import Script from "next/script";
import { siteUrl, siteTitle, siteDescription, isDeployPreview } from "@/utils/seo";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./css/globals.scss";
import "./css/premium.scss";
import "./css/elevated.scss";
import "./css/studio.scss";
import "./css/light.scss";
import "./css/reference.scss";
import "./css/project-showcase.scss";
import "./css/capabilities-showcase.scss";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Aman Kumar" },
  description: siteDescription,
  applicationName: "Aman Kumar Portfolio",
  keywords: ["Aman Kumar", "hire a web developer", "hire a developer India", "build a website", "website development services", "business website development", "custom web application development", "website redesign", "web developer Bihar"],
  robots: { index: !isDeployPreview, follow: !isDeployPreview },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  icons: {
    icon: [{ url: "/favicon-aman-v2.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/favicon-aman-v2.png",
    apple: [{ url: "/apple-touch-icon-aman-v2.png", sizes: "180x180" }],
  },
  authors: [{ name: "Aman Kumar" }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Aman Kumar Portfolio",
    images: [{ url: "/profile-professional-v2.png", alt: "Aman Kumar, full stack developer in Bihar, India" }],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/profile-professional-v2.png"],
  },
};

export default function RootLayout({ children }) {
  const gtmId = process.env.NEXT_PUBLIC_GTM;

  return (
    <html lang="en">
      <body>
        <noscript><style>{".motion-reveal,.cinematic-copy>*,.headline-line>span,.portrait-stage{opacity:1!important;transform:none!important}"}</style></noscript>
        {gtmId ? (
          <Script
            id="google-tag-manager"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${gtmId}');
              `,
            }}
          />
        ) : null}
        <ToastContainer />
        {children}
      </body>
    </html>
  );
}

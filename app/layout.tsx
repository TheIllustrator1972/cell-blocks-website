import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import {
  appData,
  openGraphMetadata,
  twitterMetadata,
} from "./common/constants";
import Script from "next/script";

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(openGraphMetadata.url),
  title: appData.name,
  description: appData.description,
  icons: {
    icon: "/AppLogo/AppLogo.svg",
  },
  openGraph: openGraphMetadata,
  twitter: twitterMetadata,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GoogleAnalyticsId = "G-B28R21DJWJ";
  return (
    <html lang="en" className={nunito.variable}>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GoogleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GoogleAnalyticsId}');
          `}
        </Script>
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}

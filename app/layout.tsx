import type { Metadata } from "next";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/700.css";
import "./globals.css";
import { getCategories } from "@/lib/content";
import { getPublicSiteSettings } from "@/lib/site-settings";
import { Analytics } from "@vercel/analytics/next";
import PublicSiteChrome from "@/components/PublicSiteChrome";
import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSiteSettings();
  const siteUrl = /^https:\/\//.test(settings.site_url)
    ? settings.site_url
    : "https://507head.com";
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.site_name,
      template: `%s | ${settings.site_name}`,
    },
    description: settings.default_description,
    applicationName: settings.site_name,
    openGraph: {
      title: settings.site_name,
      description: settings.default_description,
      siteName: settings.site_name,
      locale: "hi_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: settings.site_name,
      description: settings.default_description,
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();

  return (
    <html lang="hi">
      <head>
        <Script id="google-tag-manager-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W9976B3C"
          async
          strategy="beforeInteractive"
        />
      </head>
      <body>
        <PublicSiteChrome
          categories={categories.map(({ slug, name }) => ({ slug, name }))}
        >
          {children}
        </PublicSiteChrome>
        <Analytics />
      </body>
    </html>
  );
}

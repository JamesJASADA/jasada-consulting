import type { Metadata } from "next";
import "@carbon/styles/css/styles.css";
import "./globals.css";
import "./home.css";
import "./product-pages.css";
import { CarbonProviders } from "@/components/CarbonProviders";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CarbonProviders>{children}</CarbonProviders>
      </body>
    </html>
  );
}

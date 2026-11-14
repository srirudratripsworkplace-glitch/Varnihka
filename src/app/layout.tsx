import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { SavedPropertiesProvider } from "@/components/saved-properties";
import { basePath } from "@/lib/business";
import "./globals.css";
export const metadata: Metadata = {
  icons: { icon: `${basePath}/favicon.svg` },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "https://varnikha-properties.dewy-bell-8210.chatgpt.site",
  ),
  title: {
    default: "Varnikha Properties | Your Property. Our Priority.",
    template: "%s | Varnikha Properties",
  },
  description:
    "Discover plots, lands, homes and investment opportunities across India. Thoughtful property guidance with Varnikha Properties.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SavedPropertiesProvider>
          <Shell>{children}</Shell>
        </SavedPropertiesProvider>
      </body>
    </html>
  );
}

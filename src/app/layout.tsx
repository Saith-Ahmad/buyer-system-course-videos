import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s · ${site.shortName}` },
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: {
    type: "website",
    siteName: site.name,
    title: { default: site.name, template: `%s · ${site.shortName}` },
    description: site.description,
    url: site.url,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: { default: site.name, template: `%s · ${site.shortName}` },
    description: site.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-dvh">
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: "var(--ink)",
              colorPrimaryForeground: "var(--ink-fg)",
              colorBackground: "var(--surface)",
              colorForeground: "var(--fg)",
              colorMutedForeground: "var(--muted)",
              colorInput: "var(--surface)",
              colorInputForeground: "var(--fg)",
              colorBorder: "var(--line)",
              colorNeutral: "var(--fg)",
              borderRadius: "0.75rem",
              fontFamily: "var(--font-inter)",
            },
          }}
        >
          <Providers>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </Providers>
        </ClerkProvider>
      </body>
    </html>
  );
}

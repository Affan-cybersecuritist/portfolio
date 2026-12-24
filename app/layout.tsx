import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://mohamedaffanh.vercel.app";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-bricolage" });
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"], variable: "--font-plex" });

const TITLE = "Mohamed Affan H, cybersecurity student and builder";
const DESCRIPTION =
  "Second-year cybersecurity student and Prophaze intern. Try his projects in your browser: a UPI scam blocker, an API access tester, an intrusion detector, a fraud rule tester and a compliance auditor.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Mohamed Affan H.",
  },
  description: DESCRIPTION,
  keywords: [
    "Mohamed Affan H",
    "cybersecurity engineer",
    "network security",
    "GRC",
    "AI agents",
    "Chennai Institute of Technology",
  ],
  authors: [{ name: "Mohamed Affan H." }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Mohamed Affan H.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

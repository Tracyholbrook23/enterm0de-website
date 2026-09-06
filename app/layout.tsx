import type { Metadata } from "next";
import { Rajdhani, Montserrat } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Analytics from "./components/Analytics";
import ElectricField from "./components/ElectricField";
import MotionProvider from "./components/motion/MotionProvider";
import { PageTransitionProvider, PageFade } from "./components/motion/PageTransition";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://enterm0de.com"),
  title: {
    default: "MØDE — Enter the Realm",
    template: "%s | MØDE",
  },
  description:
    "MØDE: More Opportunities Determine Everything. One realm. Multiple lanes. Choose your dimension.",
  openGraph: {
    title: "MØDE — Enter the Realm",
    description:
      "MØDE: More Opportunities Determine Everything. One realm. Multiple lanes. Choose your dimension.",
    url: "https://enterm0de.com",
    siteName: "MØDE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MØDE — Enter the Realm",
    description:
      "MØDE: More Opportunities Determine Everything. One realm. Multiple lanes. Choose your dimension.",
  },
};

// A light Organization schema for the brand as a whole. The individual
// lanes (Senegal marketplace products, performance/tickets events) would
// each benefit from their own Product/Event schema too, but that's a
// bigger, content-specific pass — flagging rather than guessing at it here.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MØDE",
  url: "https://enterm0de.com",
  description:
    "MØDE: More Opportunities Determine Everything. One realm. Multiple lanes. Choose your dimension.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rajdhani.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-void-black text-electric-white"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Analytics />
        <MotionProvider>
          <ElectricField fixed />
          <PageTransitionProvider>
            <Nav />
            <PageFade>{children}</PageFade>
            <Footer />
          </PageTransitionProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

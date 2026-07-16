import type { Metadata } from "next";
import { Rajdhani, Montserrat } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Analytics from "./components/Analytics";
import ElectricField from "./components/ElectricField";
import MotionProvider from "./components/motion/MotionProvider";
import MotionToggle from "./components/motion/MotionToggle";
import ScrollProgress from "./components/motion/ScrollProgress";
import PageTransition from "./components/motion/PageTransition";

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
      <body className="min-h-full flex flex-col bg-void-black text-electric-white">
        <Analytics />
        <MotionProvider>
          <ElectricField fixed />
          <ScrollProgress />
          <MotionToggle />
          <Nav />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

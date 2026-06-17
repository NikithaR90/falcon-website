import type { Metadata } from "next";
import { Barlow, EB_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Falcon Investment Advisors | Singapore Regulated Investment Management",
    template: "%s | Falcon Investment Advisors",
  },
  description:
    "A trusted pan-Asian platform for investment management, wealth advisory and fund solutions. Registered Fund Management Company with the Monetary Authority of Singapore.",
  metadataBase: new URL("https://falconiasg.com"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${ebGaramond.variable}`}
    >
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-[80px]">{children}</main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}

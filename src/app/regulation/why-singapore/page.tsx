import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import Image from "next/image";
import ImportantNotice from "@/components/ui/ImportantNotice";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Singapore",
  description: "Singapore is one of Asia's leading international financial centres, recognised for its robust regulatory framework, political stability, and transparent legal system.",
};

const advantages = [
  {
    title: "Regulatory Framework",
    description: "Singapore maintains one of the most rigorous and internationally respected financial regulatory frameworks in Asia. The MAS regulatory environment provides a credible platform for fund management, wealth management and capital markets activities.",
  },
  {
    title: "Variable Capital Company",
    description: "Singapore's Variable Capital Company (VCC) framework provides a flexible and modern fund vehicle designed specifically for investment funds, with features that support multi-class capital structures, sub-funds, and professional investor access.",
  },
  {
    title: "Tax Framework",
    description: "Singapore's competitive tax framework, extensive double tax treaty network, and fund tax incentive schemes make it an attractive platform for fund structuring and international investment management.",
  },
  {
    title: "Legal System",
    description: "Singapore's transparent, English-language common law legal system is internationally respected and provides strong protections for contracts, property rights, and investor interests.",
  },
  {
    title: "Political Stability",
    description: "Singapore's consistent, long-term policy environment and political stability provide a dependable jurisdiction for financial services operations and long-term capital management.",
  },
  {
    title: "Asia Connectivity",
    description: "Singapore's position as a global financial hub with strong connectivity to Asian markets — including China, India, Southeast Asia and beyond — makes it a natural base for internationally focused investment managers.",
  },
];

export default function WhySingaporePage() {
  return (
    <>
      <Hero
        headline="Why Singapore"
        breadcrumb="Regulation & Governance / Why Singapore"
        subheadline="Singapore is one of Asia's leading international financial centres, recognised for its robust regulatory framework, political stability, transparent legal system and strong institutional infrastructure."
        bgImage="/images/singapore/long-bridge-illuminated-city-night.jpg"
      />

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <h2 className="text-[#001C2D]" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            A Leading International Financial Centre
          </h2>
          <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            <p>For internationally focused investment managers and their clients, Singapore provides a credible, well-regulated platform from which to structure, manage and access investment strategies and funds across global markets.</p>
            <p>Singapore's financial services sector is regulated by the Monetary Authority of Singapore (MAS), which maintains a robust and internationally respected regulatory framework designed to protect investors, maintain market integrity and support responsible financial market development.</p>
            <p>Falcon Investment Advisors is established in Singapore specifically to benefit from this regulatory environment, providing clients and investment partners with a trusted, well-governed platform for fund management and wealth management activities.</p>
          </div>
        </div>
      </section>

      {/* ── Marina Bay image ── */}
      <section className="relative h-[380px] md:h-[500px] overflow-hidden">
        <Image
          src="/images/singapore/marina-bay-night-reflected-water.jpg"
          alt="Marina Bay Singapore at night"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </section>

      {/* Advantages grid */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container">
          <h2 className="text-[#001C2D] mb-4" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Singapore&apos;s Key Advantages
          </h2>
          <p className="text-[#58595B] mb-12 max-w-2xl leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            Singapore offers a combination of regulatory, legal, tax and institutional advantages that make it one of the most attractive jurisdictions for international fund management and wealth management.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C5CFD4]">
            {advantages.map((item) => (
              <div key={item.title} className="bg-white p-8">
                <div className="w-8 h-0.5 bg-[#2FB88A] mb-6" />
                <p className="font-semibold text-[#001C2D] mb-3" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{item.title}</p>
                <p className="text-[#58595B] text-sm leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VCC highlight */}
      <section className="py-20 bg-[#001C2D] on-dark">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-white mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              The Variable Capital Company
            </h2>
            <div className="space-y-4 text-white/75 leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>The Variable Capital Company (VCC) is a corporate structure for investment funds established under Singapore law. It was designed to provide a modern, flexible and internationally competitive fund vehicle for use by Singapore-regulated fund managers.</p>
              <p>The VCC framework allows for the establishment of umbrella structures with multiple sub-funds, each with segregated assets and liabilities, which can be structured to meet the needs of a wide range of investment strategies and investor types.</p>
              <p>Sub-funds may be registered or unregistered, and may target retail, accredited or institutional investors, subject to applicable regulatory requirements.</p>
            </div>
          </div>
          <div className="space-y-4" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            <p className="text-[#2FB88A] text-sm uppercase tracking-widest mb-6">VCC Features</p>
            {["Multi-class and sub-fund structures", "Segregated assets and liabilities per sub-fund", "Flexible capital — subscribe and redeem at net asset value", "Compatible with Singapore's tax incentive schemes", "Open to Singapore-regulated fund managers", "Professional investor and retail fund options"].map((item) => (
              <div key={item} className="flex items-start gap-3 text-white/75 text-sm">
                <span className="text-[#2FB88A] mt-0.5 flex-shrink-0">—</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="py-20 bg-white">
        <div className="container max-w-3xl">
          <blockquote className="pull-quote" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            &ldquo;Singapore&apos;s commitment to maintaining a robust, internationally respected regulatory environment makes it one of the most credible platforms for international fund management and investment activity in Asia.&rdquo;
          </blockquote>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container">
          <Link href="/regulation" className="btn-text">
            Back to Regulation & Governance
          </Link>
        </div>
      </section>

      <ImportantNotice>
        <p>Information on this page is provided for general information only. It does not constitute legal, regulatory, tax or compliance advice. Clients and counterparties should obtain appropriate professional advice in relation to their own regulatory, legal, tax and compliance requirements in each relevant jurisdiction.</p>
      </ImportantNotice>
    </>
  );
}

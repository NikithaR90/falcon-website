import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import Link from "next/link";
import ImportantNotice from "@/components/ui/ImportantNotice";

export const metadata: Metadata = {
  title: "Strategies",
  description: "Selected investment strategies within Falcon's regulated Singapore platform.",
};

const strategies = [
  {
    title: "Oakstone UK Property Secured Income",
    tagline: "UK property-secured private credit targeting 8% p.a. net investor return, paid quarterly.",
    description: "A secured UK real-asset private credit strategy providing qualifying investors with access to short-duration lending secured against qualifying UK property.",
    href: "/strategies/oakstone-property-secured-income",
    terms: [
      { label: "Target Return", value: "8% p.a. net investor return" },
      { label: "Income Distribution", value: "Paid quarterly" },
      { label: "Typical Term", value: "12–18 months" },
      { label: "Strategy Type", value: "UK real estate private credit" },
    ],
  },
  {
    title: "Oakstone UK Development Income",
    tagline: "A UK real estate development finance strategy targeting enhanced income.",
    description: "A UK real estate development finance strategy targeting enhanced income through structured exposure to selected development projects and professionally reviewed counterparties.",
    href: "/strategies/oakstone-development-income",
    terms: [
      { label: "Strategy Type", value: "UK real estate development finance" },
      { label: "Return Profile", value: "Enhanced income" },
      { label: "Focus", value: "Selected development projects" },
      { label: "Origination", value: "Oakstone Invest" },
    ],
  },
];

export default function StrategiesPage() {
  return (
    <>
      <Hero
        headline="Selected investment strategies within Falcon's regulated Singapore platform."
        breadcrumb="Strategies"
        bgImage="/images/singapore/cityscape-night-singapore.jpg"
      />

      {/* Platform intro */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <h2 className="text-[#001C2D]" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Falcon Platform &amp; Partner Strategies
          </h2>
          <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            <p>Falcon supports selected investment strategies through a combination of regulated fund management, governance oversight, service-provider coordination and practical platform support.</p>
            <p>Strategies may be originated internally, developed with clients or introduced by selected specialist partners where external expertise, sector knowledge or market access can be brought within an appropriate fund management framework.</p>
            <p>Where Falcon supports a strategy, its role may include fund management, platform oversight, governance review, service-provider coordination, investor access support and ongoing monitoring within the agreed mandate or fund structure.</p>
            <p>Access to any strategy is subject to applicable regulatory requirements, investor eligibility, suitability assessment, onboarding requirements and relevant offering, mandate or fund documentation.</p>
          </div>
        </div>
      </section>

      {/* Oakstone Invest */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-[#001C2D] mb-6" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
                Oakstone Invest
              </h2>
              <div className="space-y-4 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                <p>Oakstone Invest is the investor access division of Oakstone Partners, focused on secured UK real-asset private credit and asset-backed fixed income opportunities for qualifying investors and professional counterparties.</p>
                <p>As part of Oakstone Partners, Oakstone Invest sits within a UK-anchored group operating internationally across capital, specialist finance and senior advisory, with a broader framework of governance, reporting and professional market practice.</p>
                <p>Oakstone Invest approaches private credit with a clear focus on capital preservation, enforceable protections and disciplined structuring. Opportunities are assessed through a real-asset lens, with emphasis on collateral quality, underwriting standards, security strength and practical enforceability.</p>
                <p>Through Falcon's regulated Singapore platform, selected Oakstone-originated strategies may be structured, governed and made accessible to eligible investors within an appropriate fund management and oversight framework.</p>
              </div>
              <div className="mt-8 p-6 border border-[#C5CFD4] bg-white">
                <p className="text-sm text-[#001C2D] font-semibold mb-1" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>Oakstone Invest</p>
                <a href="https://oakstoneinvest.com" className="text-sm text-[#2FB88A]" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>oakstoneinvest.com</a>
              </div>
            </div>
            <div
              className="bg-[#001C2D] p-10 text-white"
              style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
            >
              <p className="text-[#2FB88A] text-sm uppercase tracking-widest mb-6" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                Partnership
              </p>
              <p className="text-2xl leading-relaxed italic">
                &ldquo;Through Falcon&apos;s regulated Singapore platform, selected Oakstone-originated strategies may be structured, governed and made accessible to eligible investors.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Strategies */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-[#001C2D] mb-4" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Current Strategies
          </h2>
          <p className="text-[#58595B] mb-12 max-w-2xl" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            Selected strategies currently supported through Falcon's platform include:
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {strategies.map((s) => (
              <div key={s.href} className="border border-[#C5CFD4] p-8 flex flex-col gap-6 hover:border-[#2FB88A] transition-colors">
                <div>
                  <h3 className="text-[#001C2D] mb-3" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
                    {s.title}
                  </h3>
                  <p className="text-[#2FB88A] text-sm font-medium mb-4" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                    {s.tagline}
                  </p>
                  <p className="text-[#58595B] text-sm leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                    {s.description}
                  </p>
                </div>
                <div className="border-t border-[#C5CFD4] pt-6">
                  <table className="terms-table">
                    <tbody>
                      {s.terms.map((t) => (
                        <tr key={t.label}>
                          <td>{t.label}</td>
                          <td className="text-[#58595B]">{t.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Link href={s.href} className="btn-primary self-start">
                  View Strategy
                </Link>
                <p className="text-xs text-[#66686A]" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                  Target returns are not guaranteed. Capital may be at risk. Access is subject to investor eligibility, suitability assessment, onboarding requirements and relevant fund documentation.
                </p>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#66686A] mt-8" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            Detailed information on any strategy is available only through appropriate channels and relevant offering, mandate or fund documentation.
          </p>
        </div>
      </section>

      {/* Investor Eligibility */}
      <section className="py-20 bg-[#001C2D] on-dark">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <h2 className="text-white" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Investor Eligibility
          </h2>
          <div className="space-y-4 text-white/75 leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            <p>Access to any investment strategy managed, supported or made available through Falcon is subject to applicable regulatory requirements, investor eligibility, suitability assessment, onboarding requirements and relevant offering, mandate or fund documentation.</p>
            <p>Strategies may be restricted to eligible investors, accredited investors, institutional investors or other qualifying persons as determined under applicable law and documentation.</p>
            <p>No information on this website should be interpreted as an invitation to invest by any person who does not meet the relevant eligibility, suitability or regulatory requirements.</p>
          </div>
        </div>
      </section>

      <ImportantNotice>
        <p>Information on this page is provided for general information only. It does not constitute an offer, invitation, recommendation or solicitation to invest in any fund, product, strategy or investment opportunity.</p>
        <p>Nothing on this page should be regarded as investment, legal, tax, accounting or regulatory advice. Prospective investors should obtain appropriate professional advice before making any investment decision.</p>
        <p>Investment involves risk. Target returns, where stated in private offering materials, are not guaranteed. Capital may be at risk.</p>
      </ImportantNotice>
    </>
  );
}

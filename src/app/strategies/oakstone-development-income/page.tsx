import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import ImportantNotice from "@/components/ui/ImportantNotice";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Oakstone UK Development Income",
  description: "A UK real estate development finance strategy targeting enhanced income through structured exposure to selected development projects.",
};

const keyTerms = [
  { label: "Strategy Type", value: "UK real estate development finance" },
  { label: "Return Profile", value: "Enhanced income-focused" },
  { label: "Underlying Exposure", value: "Selected UK development projects with professionally reviewed counterparties" },
  { label: "Security Profile", value: "Secured against UK real estate development assets, subject to the terms of the relevant lending arrangements and fund documentation" },
  { label: "Strategy Origination Partner", value: "Oakstone Invest" },
  { label: "Fund Platform & Manager", value: "Falcon Investment Advisors Pte. Ltd., Singapore" },
  { label: "Investor Eligibility", value: "Qualifying investors only" },
  { label: "Access", value: "Subject to investor eligibility, suitability assessment, onboarding requirements and relevant offering, mandate or fund documentation" },
];

const parties = [
  { label: "Fund Platform & Manager", value: "Falcon Investment Advisors Pte. Ltd., Singapore" },
  { label: "Strategy Origination Partner", value: "Oakstone Invest" },
  { label: "Oakstone Group", value: "Oakstone Invest is the investor access division of Oakstone Partners, a UK-anchored group operating internationally across capital, specialist finance and senior advisory." },
  { label: "UK Development Counterparties", value: "Selected UK development counterparties as may be specified in the relevant fund documentation." },
  { label: "Professional Service Providers", value: "Administrator, auditor, legal counsel, tax advisers and other service providers to be confirmed in the relevant fund, mandate or offering documentation." },
  { label: "Investor Access & Onboarding", value: "Investor verification, onboarding, subscription processing and access to the strategy are subject to Falcon's regulatory framework, investor eligibility, suitability assessment and relevant documentation." },
];

export default function OakstoneDevelopmentPage() {
  return (
    <>
      <Hero
        headline="Oakstone UK Development Income"
        breadcrumb="Strategies / Oakstone UK Development Income"
        subheadline="A UK real estate development finance strategy targeting enhanced income through structured exposure to selected development projects and professionally reviewed counterparties."
        bgImage="/images/singapore/singapore-skyline.jpg"
      />

      {/* Strategy overview */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Strategy
            </h2>
            <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Oakstone UK Development Income is a UK real estate development finance strategy targeting enhanced income through structured exposure to selected development projects and professionally reviewed counterparties.</p>
              <p>The strategy is originated by Oakstone Invest and is designed to provide qualifying investors with access to structured development finance opportunities within the UK specialist property market.</p>
              <p>Opportunities are assessed with emphasis on counterparty quality, project viability, security structures and disciplined underwriting standards.</p>
              <p>Through Falcon's regulated Singapore platform, the strategy may be structured, governed and made accessible to eligible investors within an appropriate fund management and oversight framework.</p>
            </div>
          </div>
          <div className="bg-[#001C2D] p-10 on-dark">
            <p className="text-[#2FB88A] text-sm uppercase tracking-widest mb-6" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              Strategy Focus
            </p>
            <ul className="space-y-4" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              {["UK real estate development finance", "Enhanced income-focused returns", "Structured exposure to selected projects", "Professionally reviewed counterparties", "Disciplined underwriting & security"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/80 text-sm">
                  <span className="text-[#2FB88A] mt-0.5 flex-shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Key Terms */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container">
          <h2 className="text-[#001C2D] mb-10" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Key Terms
          </h2>
          <div className="max-w-3xl">
            <table className="terms-table">
              <tbody>
                {keyTerms.map((t) => (
                  <tr key={t.label}>
                    <td style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{t.label}</td>
                    <td className="text-[#58595B]" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{t.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Parties */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-[#001C2D] mb-10" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Parties
          </h2>
          <div className="max-w-3xl">
            <table className="terms-table">
              <tbody>
                {parties.map((p) => (
                  <tr key={p.label}>
                    <td style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{p.label}</td>
                    <td className="text-[#58595B]" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{p.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ImportantNotice title="Important Note">
        <p>Information on this strategy is provided for general information only. It does not constitute an offer, invitation, recommendation or solicitation to invest in any fund, product, strategy or investment opportunity.</p>
        <p>Access to the strategy is subject to applicable laws, investor eligibility, suitability assessment, onboarding requirements and relevant offering, mandate or fund documentation.</p>
        <p>Target returns are not guaranteed. Capital may be at risk.</p>
        <p>Prospective investors should obtain appropriate professional advice before making any investment decision.</p>
      </ImportantNotice>

      <section className="py-12 bg-white">
        <div className="container">
          <Link href="/strategies" className="btn-text">
            Back to Strategies
          </Link>
        </div>
      </section>
    </>
  );
}

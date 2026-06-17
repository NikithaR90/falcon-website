import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import ImportantNotice from "@/components/ui/ImportantNotice";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Oakstone UK Property Secured Income",
  description: "A secured UK real-asset private credit strategy targeting regular income through short-duration lending secured against qualifying UK property.",
};

const keyTerms = [
  { label: "Target Return", value: "8% p.a. net investor return" },
  { label: "Income Distribution", value: "Paid quarterly" },
  { label: "Typical Term", value: "12–18 months" },
  { label: "Strategy Type", value: "UK real estate private credit" },
  { label: "Underlying Exposure", value: "Short-duration lending secured against qualifying UK property" },
  { label: "Security Profile", value: "Secured against UK real estate assets, subject to the terms of the relevant lending arrangements and fund documentation" },
  { label: "Return Profile", value: "Regular income-focused" },
  { label: "Currency", value: "USD base currency, with other currencies subject to Falcon approval and relevant documentation" },
  { label: "Investor Eligibility", value: "Qualifying investors only" },
  { label: "Access", value: "Subject to investor eligibility, suitability assessment, onboarding requirements and relevant offering, mandate or fund documentation" },
];

const parties = [
  { label: "Fund Platform & Manager", value: "Falcon Investment Advisors Pte. Ltd., Singapore" },
  { label: "Strategy Origination Partner", value: "Oakstone Invest" },
  { label: "Oakstone Group", value: "Oakstone Invest is the investor access division of Oakstone Partners, a UK-anchored group operating internationally across capital, specialist finance and senior advisory." },
  { label: "UK Lending Counterparty", value: "An FCA-regulated UK specialist lender, or such other UK counterparty as may be specified in the relevant fund documentation." },
  { label: "Professional Service Providers", value: "Administrator, auditor, legal counsel, tax advisers and other service providers to be confirmed in the relevant fund, mandate or offering documentation." },
  { label: "Investor Access & Onboarding", value: "Investor verification, onboarding, subscription processing and access to the strategy are subject to Falcon's regulatory framework, investor eligibility, suitability assessment and relevant documentation." },
];

export default function OakstonePropertyPage() {
  return (
    <>
      <Hero
        headline="Oakstone UK Property Secured Income"
        breadcrumb="Strategies / Oakstone UK Property Secured Income"
        subheadline="UK property-secured private credit targeting 8% p.a. net investor return, paid quarterly."
        bgImage="/images/singapore/modern-building-singapore.jpg"
      />

      {/* Strategy overview */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Strategy
            </h2>
            <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Oakstone UK Property Secured Income is a secured UK real-asset private credit strategy targeting regular income through short-duration lending secured against qualifying UK property.</p>
              <p>The strategy is originated by Oakstone Invest and is designed to provide qualifying investors with access to asset-backed fixed income opportunities within the UK specialist property finance market.</p>
              <p>Investor capital is intended to be deployed into short-duration secured lending opportunities, with an emphasis on collateral quality, underwriting discipline, security strength, repayment visibility and practical enforceability.</p>
              <p>Through Falcon's regulated Singapore platform, the strategy may be structured, governed and made accessible to eligible investors within an appropriate fund management and oversight framework.</p>
            </div>
          </div>
          <div className="bg-[#F4F6F5] p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-6" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              Key Highlights
            </p>
            <div className="grid grid-cols-2 gap-px bg-[#C5CFD4]">
              {[
                { label: "Target Return", value: "8% p.a." },
                { label: "Paid", value: "Quarterly" },
                { label: "Term", value: "12–18 months" },
                { label: "Type", value: "Private Credit" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white p-6">
                  <p className="stat-number text-2xl mb-1">{value}</p>
                  <p className="text-xs text-[#58595B] uppercase tracking-wider" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{label}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#66686A] mt-4" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              Target returns are not guaranteed. Capital may be at risk.
            </p>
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
        <p>Target returns are not guaranteed. Capital may be at risk. Returns and capital repayment remain subject to the performance and repayment of the underlying lending arrangements, the value and liquidity of the relevant security, counterparty performance, enforcement risk, operational risk and other risks described in the relevant documentation.</p>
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

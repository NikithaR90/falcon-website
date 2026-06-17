import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import Image from "next/image";
import ImportantNotice from "@/components/ui/ImportantNotice";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Regulation & Governance",
  description: "Falcon Investment Advisors is a licensed fund management company regulated by the Monetary Authority of Singapore.",
};

const regulatoryItems = [
  {
    label: "Licence Type",
    value: "Capital Markets Services (CMS) Licence",
  },
  {
    label: "Regulated Activities",
    value: "Fund Management",
  },
  {
    label: "Regulator",
    value: "Monetary Authority of Singapore (MAS)",
  },
  {
    label: "Jurisdiction",
    value: "Singapore",
  },
];

const governanceItems = [
  {
    title: "Regulatory Oversight",
    description: "Falcon operates as a licensed fund management company under the regulatory framework of the Monetary Authority of Singapore, subject to ongoing supervisory oversight and compliance requirements.",
  },
  {
    title: "Investor Protection",
    description: "Falcon's licensing and regulatory framework is designed to protect the interests of investors and eligible clients, with requirements relating to conduct, disclosure, risk management and operational standards.",
  },
  {
    title: "Compliance Framework",
    description: "Falcon maintains internal compliance policies, procedures and controls appropriate to its regulated activities, including anti-money laundering, know-your-client, and investor suitability requirements.",
  },
  {
    title: "Fund Governance",
    description: "Where Falcon acts as fund manager, governance arrangements include appropriate oversight, reporting, service-provider coordination and documentation within the applicable fund management framework.",
  },
];

export default function RegulationPage() {
  return (
    <>
      <Hero
        headline="Regulated fund management in Singapore."
        breadcrumb="Regulation & Governance"
        subheadline="Falcon Investment Advisors Pte. Ltd. is a licensed fund management company regulated by the Monetary Authority of Singapore."
        bgImage="/images/singapore/singapore-skyline.jpg"
      />

      {/* Regulatory status */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Regulatory Status
            </h2>
            <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Falcon Investment Advisors Pte. Ltd. holds a Capital Markets Services (CMS) Licence issued by the Monetary Authority of Singapore (MAS) for the regulated activity of fund management.</p>
              <p>Singapore's regulatory framework for fund management is among the most well-developed and internationally respected in Asia. Regulated fund managers are subject to conduct, disclosure, risk management and operational requirements designed to protect the interests of investors and maintain the integrity of Singapore's capital markets.</p>
              <p>Falcon's Singapore licence provides a credible, well-regulated platform from which to deliver fund management, wealth management, family office and fund services to eligible clients and investment partners.</p>
            </div>
          </div>
          <div className="bg-[#F4F6F5] p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-6" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              Regulatory Details
            </p>
            <table className="terms-table">
              <tbody>
                {regulatoryItems.map((item) => (
                  <tr key={item.label}>
                    <td style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{item.label}</td>
                    <td className="text-[#58595B]" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-[#66686A] mt-6" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              Falcon&apos;s regulatory status can be verified on the MAS Financial Institutions Directory.
            </p>
          </div>
        </div>
      </section>

      {/* ── Singapore cityscape at night ── */}
      <section className="relative h-[360px] md:h-[480px] overflow-hidden">
        <Image
          src="/images/singapore/cityscape-night-singapore.jpg"
          alt="Singapore cityscape at night"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </section>

      {/* Governance framework */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container">
          <h2 className="text-[#001C2D] mb-4" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Governance Framework
          </h2>
          <p className="text-[#58595B] mb-12 max-w-2xl leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            Falcon&apos;s operations are governed by Singapore&apos;s fund management regulatory framework and by internal policies and procedures appropriate to its regulated activities.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#C5CFD4]">
            {governanceItems.map((item) => (
              <div key={item.title} className="bg-white p-8">
                <p className="font-semibold text-[#001C2D] mb-3" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{item.title}</p>
                <p className="text-[#58595B] text-sm leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAS & Singapore */}
      <section className="py-20 bg-[#001C2D] on-dark">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <h2 className="text-white" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            The Monetary Authority of Singapore
          </h2>
          <div className="space-y-4 text-white/75 leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            <p>The Monetary Authority of Singapore (MAS) is Singapore's central bank and integrated financial regulator. It regulates and supervises financial institutions operating in Singapore, including banks, insurers, fund managers and capital markets intermediaries.</p>
            <p>MAS maintains a robust regulatory framework designed to maintain the safety and soundness of Singapore's financial system while enabling responsible financial market development and innovation.</p>
            <p>Singapore's fund management industry is subject to the Securities and Futures Act (SFA) and the Financial Advisers Act (FAA), together with the regulations, guidelines, notices and codes issued thereunder by MAS.</p>
          </div>
        </div>
      </section>

      {/* Why Singapore link */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-[#001C2D] mb-6" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
                Why Singapore
              </h2>
              <div className="space-y-4 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                <p>Singapore is one of Asia's leading international financial centres, recognised for its robust regulatory framework, political stability, transparent legal system and strong institutional infrastructure.</p>
                <p>For internationally focused investment managers and their clients, Singapore provides a credible, well-regulated platform from which to structure, manage and access investment strategies and funds across global markets.</p>
              </div>
              <div className="mt-8">
                <Link href="/regulation/why-singapore" className="btn-primary">
                  Why Singapore
                </Link>
              </div>
            </div>
            <div className="bg-[#F4F6F5] p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-6" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                Singapore Advantages
              </p>
              <ul className="space-y-4" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                {["AAA-rated sovereign credit", "Robust, internationally-respected legal system", "Variable Capital Company (VCC) fund framework", "Extensive double tax treaty network", "Political stability and rule of law", "Strong Asia connectivity"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#58595B] text-sm">
                    <span className="text-[#2FB88A] mt-0.5 flex-shrink-0">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ImportantNotice>
        <p>Falcon Investment Advisors Pte. Ltd. holds a Capital Markets Services (CMS) Licence issued by the Monetary Authority of Singapore for the regulated activity of fund management. Falcon&apos;s regulatory status can be verified on the MAS Financial Institutions Directory.</p>
        <p>Information on this page is provided for general information only. It does not constitute legal, regulatory or compliance advice. Clients and counterparties should obtain appropriate professional advice in relation to their own regulatory, legal and compliance requirements.</p>
      </ImportantNotice>
    </>
  );
}

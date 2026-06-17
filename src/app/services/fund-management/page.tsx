import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import NextImage from "next/image";
import SupportItems from "@/components/ui/SupportItems";
import FalconsRole from "@/components/ui/FalconsRole";
import SuitableFor from "@/components/ui/SuitableFor";
import OtherServices from "@/components/ui/OtherServices";
import ImportantNotice from "@/components/ui/ImportantNotice";

export const metadata: Metadata = {
  title: "Fund Management",
  description: "Regulated fund management and oversight for selected investment strategies.",
};

const supportItems = [
  { label: "Mandate Review", description: "Reviewing investment objectives, strategy parameters, liquidity requirements, risk profile and suitability considerations." },
  { label: "Investment Oversight", description: "Monitoring selected strategies, portfolio exposures and mandate alignment within the agreed investment framework." },
  { label: "Risk & Governance", description: "Supporting risk review, governance processes, documentation and compliance-aware oversight." },
  { label: "Service Provider Coordination", description: "Working with administrators, custodians, auditors, legal advisers, tax advisers and other professional service providers where required." },
  { label: "Reporting & Review", description: "Supporting ongoing reporting, portfolio review and communication with relevant stakeholders." },
];

const roleItems = [
  "Acting as regulated fund manager within the applicable mandate or fund structure",
  "Reviewing investment strategy, mandate parameters and suitability considerations",
  "Supporting fund or mandate establishment with professional advisers",
  "Monitoring portfolio composition, liquidity, exposure and mandate alignment",
  "Conducting risk review against agreed investment parameters",
  "Supporting reporting, governance and stakeholder communication",
  "Coordinating with administrators, custodians, auditors and other service providers where required",
];

const suitableItems = [
  { title: "Eligible Investors", description: "Investors seeking access to professionally managed investment strategies within an appropriate regulated framework." },
  { title: "Family Offices", description: "Families and family offices requiring investment oversight, reporting discipline and structured mandate management." },
  { title: "Professional Partners", description: "Investment partners, advisers and specialist originators seeking regulated fund management support for selected strategies." },
  { title: "Fund Vehicles", description: "Funds, VCCs, sub-funds and other investment vehicles requiring manager oversight and governance support." },
];

const otherServices = [
  { title: "Wealth Management", description: "Investment advisory and wealth planning support for families, entrepreneurs and private clients seeking disciplined, long-term capital stewardship.", href: "/services/wealth-management" },
  { title: "Family Office Services", description: "Family office set-up, management and coordination for families with complex, multi-jurisdictional wealth, governance and succession requirements.", href: "/services/family-office" },
  { title: "Fund Services", description: "Structuring and platform support for investment funds, VCCs and sub-funds, including partner-led arrangements and ongoing governance support.", href: "/services/fund-services" },
];

export default function FundManagementPage() {
  return (
    <>
      <Hero
        headline="Regulated fund management and oversight for selected investment strategies."
        breadcrumb="Our Services / Fund Management"
        bgImage="/images/singapore/long-bridge-illuminated-city-night.jpg"
      />

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Fund Management
            </h2>
            <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Falcon provides regulated fund management and investment oversight for selected strategies, eligible investors and professional counterparties.</p>
              <p>As a Registered Fund Management Company with the Monetary Authority of Singapore, Falcon provides a disciplined framework through which investment mandates, fund vehicles and professionally managed strategies can be structured, monitored and governed.</p>
              <p>The firm supports investment activity through appropriate oversight, risk awareness, documentation, reporting and service-provider coordination, allowing clients and partners to operate within a regulated fund management environment.</p>
            </div>
          </div>
          <div className="relative h-[380px] overflow-hidden">
            <NextImage
              src="/images/singapore/modern-building-singapore.jpg"
              alt="Singapore financial district"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <SupportItems
        title="Fund Management Support"
        intro="Falcon's fund management capability is designed to support the full investment lifecycle. Support may include:"
        items={supportItems}
      />

      <FalconsRole items={roleItems} />
      <SuitableFor items={suitableItems} />
      <OtherServices services={otherServices} />
      <ImportantNotice>
        <p>Falcon&apos;s fund management services are provided subject to applicable regulatory requirements, investor eligibility, suitability assessment and relevant fund or mandate documentation.</p>
        <p>Information on this page is provided for general information only and does not constitute an offer, recommendation or solicitation to invest in any fund, product or strategy.</p>
      </ImportantNotice>
    </>
  );
}

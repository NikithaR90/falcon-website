import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import NextImage from "next/image";
import SupportItems from "@/components/ui/SupportItems";
import FalconsRole from "@/components/ui/FalconsRole";
import SuitableFor from "@/components/ui/SuitableFor";
import OtherServices from "@/components/ui/OtherServices";
import ImportantNotice from "@/components/ui/ImportantNotice";

export const metadata: Metadata = {
  title: "Wealth Management",
  description: "Personalised wealth advisory and investment planning for private clients and families.",
};

const supportItems = [
  { label: "Wealth Planning", description: "Understanding client objectives, family priorities, liquidity needs, investment horizon and long-term wealth goals." },
  { label: "Portfolio Strategy", description: "Designing investment strategies and portfolio allocations aligned with the client's risk profile, objectives and capital requirements." },
  { label: "Investment Advisory", description: "Providing advisory support across suitable investment opportunities, asset classes and portfolio decisions." },
  { label: "Risk & Liquidity Review", description: "Assessing portfolio risk, concentration, liquidity, time horizon and suitability considerations." },
  { label: "Reporting & Review", description: "Supporting regular portfolio review, client reporting and ongoing communication." },
];

const roleItems = [
  "Understanding client objectives, preferences, risk profile and liquidity requirements",
  "Designing tailored wealth and investment strategies",
  "Supporting portfolio allocation and investment selection",
  "Reviewing investment exposure, concentration and suitability",
  "Coordinating with banks, custodians, advisers and product providers where required",
  "Providing regular review, reporting and client communication",
  "Supporting long-term capital preservation, growth and intergenerational wealth planning",
];

const suitableItems = [
  { title: "High-Net-Worth Individuals", description: "Private clients seeking personalised investment advisory and long-term wealth planning support." },
  { title: "Entrepreneurs", description: "Business owners seeking to organise, preserve and manage personal or family capital." },
  { title: "Families", description: "Families requiring structured investment advisory, portfolio oversight and continuity across generations." },
  { title: "Private Clients with Complex Wealth", description: "Clients with multiple banking relationships, investment exposures or assets requiring coordinated oversight." },
];

const otherServices = [
  { title: "Fund Management", description: "Regulated fund management and oversight for selected investment strategies, eligible investors and professional counterparties.", href: "/services/fund-management" },
  { title: "Family Office Services", description: "Family office set-up, management and coordination for families with complex, multi-jurisdictional wealth, governance and succession requirements.", href: "/services/family-office" },
  { title: "Fund Services", description: "Structuring and platform support for investment funds, VCCs and sub-funds, including partner-led arrangements and ongoing governance support.", href: "/services/fund-services" },
];

export default function WealthManagementPage() {
  return (
    <>
      <Hero
        headline="Personalised wealth advisory and investment planning for private clients and families."
        breadcrumb="Our Services / Wealth Management"
        bgImage="/images/singapore/marina-bay-night-reflected-water.jpg"
      />

      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Wealth Management
            </h2>
            <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Falcon provides wealth management and investment advisory support for high-net-worth individuals, entrepreneurs, families and private clients.</p>
              <p>The firm works closely with clients to understand their financial objectives, investment preferences, liquidity requirements, time horizon and risk profile before shaping suitable wealth and investment strategies.</p>
              <p>Falcon's wealth management approach is relationship-led and tailored, combining disciplined investment thinking with long-term capital stewardship, regular review and personalised client support.</p>
            </div>
          </div>
          <div className="relative h-[380px] overflow-hidden">
            <NextImage
              src="/images/singapore/singapore-skyline.jpg"
              alt="Singapore skyline"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <SupportItems
        title="Wealth Advisory Support"
        intro="Falcon's wealth advisory capability is designed to help clients organise, manage and review their financial affairs with greater clarity and discipline. Support may include:"
        items={supportItems}
      />

      <FalconsRole items={roleItems} />
      <SuitableFor items={suitableItems} />
      <OtherServices services={otherServices} />
      <ImportantNotice>
        <p>Falcon&apos;s wealth management services are provided subject to applicable regulatory requirements, client suitability, mandate terms and relevant advisory or investment documentation.</p>
        <p>Information on this page is provided for general information only and does not constitute an offer, recommendation or solicitation to invest in any fund, product or strategy.</p>
      </ImportantNotice>
    </>
  );
}

import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import NextImage from "next/image";
import SupportItems from "@/components/ui/SupportItems";
import FalconsRole from "@/components/ui/FalconsRole";
import SuitableFor from "@/components/ui/SuitableFor";
import OtherServices from "@/components/ui/OtherServices";
import ImportantNotice from "@/components/ui/ImportantNotice";

export const metadata: Metadata = {
  title: "Family Office Services",
  description: "Structured family office support for complex wealth, governance and succession needs.",
};

const supportItems = [
  { label: "Family Office Set-Up", description: "Supporting the establishment of family office arrangements, operating frameworks and service-provider relationships." },
  { label: "Governance & Decision-Making", description: "Helping families create clearer decision-making processes, reporting lines and governance structures." },
  { label: "Investment Oversight", description: "Supporting investment governance, portfolio review, asset allocation and coordination across banking or investment relationships." },
  { label: "Succession & Continuity", description: "Assisting families with long-term planning, succession considerations and the preservation of family wealth across generations." },
  { label: "Adviser Coordination", description: "Working with legal, tax, fiduciary, banking, insurance and other professional advisers where required." },
];

const roleItems = [
  "Understanding family objectives, priorities, asset base and long-term requirements",
  "Supporting the design and establishment of family office arrangements",
  "Coordinating with banks, investment managers and professional advisers",
  "Supporting investment governance, reporting and portfolio oversight",
  "Assisting with succession, legacy and continuity planning",
  "Helping families manage multi-jurisdictional wealth and cross-border considerations",
  "Providing senior-led, relationship-driven support over time",
];

const suitableItems = [
  { title: "Entrepreneurial Families", description: "Families seeking to organise personal, business and investment wealth within a more structured framework." },
  { title: "Cross-Border Families", description: "Families with assets, relationships or family members across multiple jurisdictions requiring coordinated oversight." },
  { title: "Next-Generation Wealth", description: "Families preparing for succession, continuity, governance and intergenerational wealth transfer." },
  { title: "Family Offices", description: "Existing family offices requiring investment oversight, adviser coordination, reporting support or access to regulated fund platform capability." },
];

const otherServices = [
  { title: "Fund Management", description: "Regulated fund management and oversight for selected investment strategies, eligible investors and professional counterparties.", href: "/services/fund-management" },
  { title: "Wealth Management", description: "Investment advisory and wealth planning support for families, entrepreneurs and private clients seeking disciplined, long-term capital stewardship.", href: "/services/wealth-management" },
  { title: "Fund Services", description: "Structuring and platform support for investment funds, VCCs and sub-funds, including partner-led arrangements and ongoing governance support.", href: "/services/fund-services" },
];

export default function FamilyOfficePage() {
  return (
    <>
      <Hero
        headline="Structured family office support for complex wealth, governance and succession needs."
        breadcrumb="Our Services / Family Office Services"
        bgImage="/images/singapore/merlion-statue-cityscape-singapore.jpg"
      />

      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Family Office Services
            </h2>
            <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Falcon supports families seeking a more structured and professionally coordinated approach to wealth, investment oversight and long-term family continuity.</p>
              <p>For entrepreneurial families and private clients with assets, interests or family members across multiple jurisdictions, the management of wealth can become increasingly complex. Falcon helps families organise their affairs through appropriate family office arrangements, governance support, adviser coordination and investment oversight.</p>
              <p>The firm's approach is discreet, senior-led and relationship-driven, helping families establish practical structures that support decision-making, reporting, succession planning and multi-generational capital stewardship.</p>
            </div>
          </div>
          <div className="relative h-[380px] overflow-hidden">
            <NextImage
              src="/images/singapore/cityscape-singapore-panoramic-night-concept.jpg"
              alt="Singapore cityscape panoramic"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <SupportItems
        title="Family Office Support"
        intro="Falcon's family office capability is designed to help families bring greater structure, visibility and coordination to their financial affairs. Support may include:"
        items={supportItems}
      />

      <FalconsRole items={roleItems} />
      <SuitableFor items={suitableItems} />
      <OtherServices services={otherServices} />
      <ImportantNotice>
        <p>Falcon&apos;s family office services are provided subject to applicable regulatory requirements, client suitability, mandate terms and relevant advisory, investment or family office documentation.</p>
        <p>Information on this page is provided for general information only and does not constitute legal, tax, investment or succession planning advice. Clients should obtain appropriate professional advice in each relevant jurisdiction.</p>
      </ImportantNotice>
    </>
  );
}

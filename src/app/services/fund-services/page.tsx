import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import NextImage from "next/image";
import SupportItems from "@/components/ui/SupportItems";
import FalconsRole from "@/components/ui/FalconsRole";
import SuitableFor from "@/components/ui/SuitableFor";
import OtherServices from "@/components/ui/OtherServices";
import ImportantNotice from "@/components/ui/ImportantNotice";

export const metadata: Metadata = {
  title: "Fund Services",
  description: "Singapore VCC and sub-fund platform support for selected investment strategies.",
};

const supportItems = [
  { label: "VCC Structuring", description: "Supporting the establishment and operation of Singapore Variable Capital Company structures for selected investment strategies." },
  { label: "Sub-Fund Arrangements", description: "Supporting sub-fund creation, governance and coordination within an appropriate umbrella fund or platform structure." },
  { label: "Partner-Led Strategies", description: "Working with selected specialist partners and originators where external sector expertise can be brought within a regulated fund management framework." },
  { label: "Service Provider Coordination", description: "Coordinating with legal advisers, fund administrators, auditors, tax advisers, custodians, compliance providers and other professional service providers." },
  { label: "Governance & Oversight", description: "Supporting ongoing governance, reporting, documentation and oversight across the fund lifecycle." },
];

const roleItems = [
  "Supporting VCC and sub-fund establishment with professional advisers",
  "Acting as regulated fund manager where appointed",
  "Coordinating fund platform, administration and service-provider arrangements",
  "Supporting fund documentation, governance and reporting processes",
  "Reviewing investment strategy parameters and mandate suitability",
  "Supporting investor access processes, subject to eligibility and documentation",
  "Providing ongoing oversight within the applicable fund management framework",
];

const suitableItems = [
  { title: "Investment Partners", description: "Specialist originators, advisers or investment partners seeking a regulated platform for selected strategies." },
  { title: "Family Offices", description: "Families and family offices seeking structured fund arrangements for investment management, reporting or governance purposes." },
  { title: "Professional Investors", description: "Eligible investors seeking access to professionally structured investment strategies through appropriate fund vehicles." },
  { title: "Fund Sponsors", description: "Sponsors or managers requiring VCC, sub-fund, governance or regulated fund management support." },
];

const otherServices = [
  { title: "Fund Management", description: "Regulated fund management and oversight for selected investment strategies, eligible investors and professional counterparties.", href: "/services/fund-management" },
  { title: "Wealth Management", description: "Investment advisory and wealth planning support for families, entrepreneurs and private clients seeking disciplined, long-term capital stewardship.", href: "/services/wealth-management" },
  { title: "Family Office Services", description: "Family office set-up, management and coordination for families with complex, multi-jurisdictional wealth, governance and succession requirements.", href: "/services/family-office" },
];

export default function FundServicesPage() {
  return (
    <>
      <Hero
        headline="Singapore VCC and sub-fund platform support for selected investment strategies."
        breadcrumb="Our Services / Fund Services"
        bgImage="/images/singapore/central-business-district-singapore.jpg"
      />

      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Fund Services
            </h2>
            <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Falcon provides fund structuring and platform support for clients, families and professional partners seeking to establish or operate investment funds, including Singapore Variable Capital Company structures and sub-funds.</p>
              <p>The firm supports selected fund arrangements through a combination of regulated fund management capability, governance oversight, service-provider coordination and practical structuring experience.</p>
              <p>For specialist investment partners, Falcon can provide a regulated platform through which defined strategies may be structured, governed and made accessible to eligible investors within an appropriate fund framework.</p>
            </div>
          </div>
          <div className="relative h-[380px] overflow-hidden">
            <NextImage
              src="/images/singapore/cityscape-night-singapore.jpg"
              alt="Singapore cityscape at night"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <SupportItems
        title="VCC & Sub-Fund Support"
        intro="Falcon's fund services capability is designed to support clients and partners through the key stages of establishing and operating fund structures. Support may include:"
        items={supportItems}
      />

      <FalconsRole items={roleItems} />
      <SuitableFor items={suitableItems} />
      <OtherServices services={otherServices} />
      <ImportantNotice>
        <p>Falcon&apos;s fund services are provided subject to applicable regulatory requirements, investor eligibility, suitability assessment and relevant fund, mandate or offering documentation.</p>
        <p>Information on this page is provided for general information only and does not constitute an offer, invitation, recommendation or solicitation to invest in any fund, product or strategy. Investment access, where available, is subject to applicable laws, investor eligibility and relevant offering documents.</p>
      </ImportantNotice>
    </>
  );
}

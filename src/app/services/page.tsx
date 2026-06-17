import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Tailored investment, family office and fund platform solutions for clients and partners across Asia.",
};

const services = [
  {
    title: "Fund Management",
    description: "Falcon provides regulated fund management and oversight for selected investment strategies, eligible investors and professional counterparties. The firm supports investment mandates through disciplined selection, portfolio oversight, risk monitoring and ongoing governance within an appropriate regulated framework.",
    href: "/services/fund-management",
  },
  {
    title: "Wealth Management",
    description: "Falcon provides investment advisory and wealth planning support for families, entrepreneurs and private clients seeking disciplined, long-term capital stewardship. The firm works with clients to understand their objectives, risk profile, liquidity needs and time horizon, helping shape suitable investment strategies and long-term wealth planning solutions.",
    href: "/services/wealth-management",
  },
  {
    title: "Family Office Services",
    description: "Falcon supports families seeking a more structured approach to wealth, governance, succession and long-term continuity. Services may include family office set-up, management and coordination, adviser engagement, reporting, investment governance and support for multi-jurisdictional family wealth arrangements.",
    href: "/services/family-office",
  },
  {
    title: "Fund Services",
    description: "Falcon provides structuring and platform support for investment funds, VCCs and sub-funds, including partner-led arrangements and ongoing governance support. The firm works with selected clients and investment partners to support fund establishment, service-provider coordination, regulated fund management and governance.",
    href: "/services/fund-services",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        headline="Tailored investment, family office and fund platform solutions for clients and partners across Asia."
        breadcrumb="Our Services"
        bgImage="/images/singapore/cityscape-singapore-panoramic-night-concept.jpg"
      />

      {/* Service overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-[#001C2D] mb-12" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Service Overview
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#C5CFD4]">
            {services.map((s) => (
              <div key={s.href} className="bg-white p-10 flex flex-col gap-6">
                <h3 className="text-[#001C2D]" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
                  {s.title}
                </h3>
                <p className="text-[#58595B] leading-relaxed flex-1" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                  {s.description}
                </p>
                <Link href={s.href} className="btn-text self-start">
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modern Singapore building ── */}
      <section className="relative h-[360px] md:h-[480px] overflow-hidden">
        <Image
          src="/images/singapore/modern-building-singapore.jpg"
          alt="Modern Singapore building"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container text-center">
          <h2 className="text-[#001C2D] mb-5" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Start a Conversation
          </h2>
          <p className="text-[#58595B] mb-10 max-w-xl mx-auto leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            For enquiries relating to any of our services, please contact Falcon Investment Advisors.
          </p>
          <Link href="/contact" className="btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

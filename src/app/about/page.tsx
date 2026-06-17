import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Providing investment, wealth advisory and fund platform solutions across Asia, anchored in Singapore.",
};

const strategies = ["Equities", "Private Credit", "Real Estate", "Private Equity", "Trade Finance", "Long Hold"];

export default function AboutPage() {
  return (
    <>
      <Hero
        headline="Providing investment, wealth advisory and fund platform solutions across Asia, anchored in Singapore."
        breadcrumb="About Us"
        bgImage="/images/singapore/beautiful-architecture-building-exterior-singapore-city.jpg"
      />

      {/* Falcon Investment Advisors */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <h2 style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Falcon Investment Advisors
            </h2>
            <div className="space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>
                Falcon brings together investment management expertise, private client advisory and fund platform
                capability to support clients and partners with tailored, professionally managed solutions.
              </p>
              <p>
                Our role is to reduce complexity: helping clients structure wealth, establish family office arrangements,
                manage investment mandates and access regulated fund platforms with appropriate governance and oversight.
              </p>
              <p>
                We combine close client relationships with a trusted professional network across relevant markets,
                allowing us to provide responsive execution, senior attention and carefully coordinated support.
              </p>
              <p>
                For selected partners, including Oakstone Invest, Falcon also provides a regulated platform through which
                specialist investment strategies can be structured, governed and made accessible to eligible investors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CBD Singapore image ── */}
      <section className="relative h-[380px] md:h-[500px] overflow-hidden">
        <Image
          src="/images/singapore/central-business-district-singapore.jpg"
          alt="Singapore Central Business District"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </section>

      {/* Strategies */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container">
          <h2 className="text-[#001C2D] mb-6" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Strategies
          </h2>
          <p className="text-[#58595B] mb-10 max-w-2xl leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            Falcon considers selected investment strategies across public and private markets, while maintaining a
            disciplined approach to risk, liquidity and suitability.
          </p>
          <div className="flex flex-wrap gap-3">
            {strategies.map((s) => (
              <span
                key={s}
                className="px-5 py-2.5 border border-[#C5CFD4] text-[#001C2D] text-sm bg-white"
                style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
              >
                {s}
              </span>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/strategies" className="btn-primary">
              View Strategies
            </Link>
          </div>
        </div>
      </section>

      {/* CTA to Leadership */}
      <section className="py-20 bg-white">
        <div className="container flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="text-[#001C2D] mb-4" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
              Leadership &amp; Approach
            </h2>
            <p className="text-[#58595B] max-w-lg" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              Senior investment judgement, relationship-led advisory and disciplined oversight.
            </p>
          </div>
          <Link href="/about/leadership" className="btn-primary flex-shrink-0">
            Meet the Team
          </Link>
        </div>
      </section>
    </>
  );
}

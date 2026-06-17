import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ServiceCard from "@/components/ui/ServiceCard";

export const metadata: Metadata = {
  title: "Falcon Investment Advisors | Singapore Regulated Investment Management",
  description:
    "A trusted pan-Asian platform for investment management, wealth advisory and fund solutions. Registered Fund Management Company with the Monetary Authority of Singapore.",
};

const services = [
  {
    title: "Fund Management",
    description:
      "Regulated fund management and oversight for selected investment strategies, eligible investors and professional counterparties.",
    href: "/services/fund-management",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <rect x="4" y="12" width="32" height="24" rx="2" />
        <path d="M4 18h32M13 18V10a7 7 0 0114 0v8" />
      </svg>
    ),
  },
  {
    title: "Wealth Management",
    description:
      "Investment advisory and wealth planning support for families, entrepreneurs and private clients seeking disciplined, long-term capital stewardship.",
    href: "/services/wealth-management",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M20 4v32M8 16l12-12 12 12M8 28h24" />
        <circle cx="20" cy="20" r="4" />
      </svg>
    ),
  },
  {
    title: "Family Office Services",
    description:
      "Family office set-up, management and coordination for families with complex, multi-jurisdictional wealth, governance and succession requirements.",
    href: "/services/family-office",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M6 36V18L20 6l14 12v18" />
        <rect x="14" y="24" width="12" height="12" />
      </svg>
    ),
  },
  {
    title: "Fund Services",
    description:
      "Structuring and platform support for investment funds, VCCs and sub-funds, including partner-led fund arrangements and ongoing governance support.",
    href: "/services/fund-services",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <circle cx="20" cy="20" r="14" />
        <path d="M20 6v28M6 20h28" />
        <path d="M10 10l20 20M30 10L10 30" strokeWidth="1" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-[#001C2D] relative overflow-hidden min-h-[620px] md:min-h-[740px] flex items-center">
        {/* Video background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-finance.mp4" type="video/mp4" />
        </video>
        {/* Minimal overlay — just enough to keep text readable */}
        <div className="absolute inset-0 bg-[#001C2D]/30 pointer-events-none" />
        <div className="container relative z-10 py-28 md:py-40 w-full">
          <h1
            className="hero-enter hero-enter-2 text-white max-w-3xl"
            style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
          >
            Singapore Regulated Investment Management
          </h1>
          <p
            className="hero-enter hero-enter-3 mt-8 text-white/80 max-w-xl text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
          >
            A trusted pan-Asian platform for investment management, wealth advisory and fund solutions.
          </p>
          <div className="hero-enter hero-enter-3 mt-10 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              Our Services
            </Link>
            <Link href="/contact" className="btn-text on-dark">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── Our Services ── */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2
            className="text-[#001C2D] mb-3"
            style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
          >
            Our Services
          </h2>
          <p
            className="text-[#58595B] text-base mb-12 max-w-2xl"
            style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
          >
            Tailored investment, family office and fund platform solutions for clients and partners across Asia.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <ServiceCard
                key={s.href}
                icon={s.icon}
                title={s.title}
                description={s.description}
                href={s.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── About Falcon ── */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2
                className="text-[#001C2D] mb-8"
                style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
              >
                Falcon Investment Advisors
              </h2>
              <div
                className="space-y-5 text-[#58595B] text-base leading-relaxed"
                style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
              >
                <p>
                  Falcon Investment Advisors is an independent asset management and investment advisory firm serving
                  high-net-worth individuals, families, institutions and selected professional partners.
                </p>
                <p>
                  Founded in 2008 in the United Arab Emirates and now registered with the Monetary Authority of Singapore
                  as a Registered Fund Management Company, Falcon combines relationship-led advisory with disciplined
                  investment oversight and regulated fund management capability.
                </p>
                <p>
                  The firm also works with selected investment partners, including Oakstone Invest, where specialist
                  origination and sector expertise can be brought within an appropriate fund management, governance and
                  platform framework.
                </p>
              </div>
              <div className="mt-10">
                <Link href="/about" className="btn-primary">
                  About Falcon
                </Link>
              </div>
            </div>

            {/* Decorative sidebar — key facts */}
            <div className="grid grid-cols-2 gap-px bg-[#C5CFD4]">
              {[
                { label: "Founded", value: "2008" },
                { label: "Singapore Registered", value: "2012" },
                { label: "Regulatory Status", value: "RFMC" },
                { label: "Headquarters", value: "Singapore" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white p-8">
                  <p
                    className="stat-number mb-2"
                    style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
                  >
                    {value}
                  </p>
                  <p
                    className="text-sm text-[#58595B] uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Singapore Skyline ── full-width visual break ── */}
      <section className="relative h-[420px] md:h-[540px] overflow-hidden">
        <Image
          src="/images/singapore/singapore-skyline.jpg"
          alt="Singapore skyline"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
      </section>

      {/* ── Pull quote ── */}
      <section className="py-24 bg-white">
        <div className="container">
          <blockquote className="pull-quote max-w-4xl mx-auto text-center px-8">
            Falcon combines relationship-led advisory with disciplined investment oversight and regulated fund
            management capability from its base in Singapore.
          </blockquote>
        </div>
      </section>
    </>
  );
}

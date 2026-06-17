import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";

export const metadata: Metadata = {
  title: "Leadership & Approach",
  description: "Senior investment judgement, relationship-led advisory and disciplined oversight.",
};

const leaders = [
  {
    name: "Sankara Subramanian",
    title: "Founder & Managing Director",
    bio: [
      "Sankara Subramanian is the Founder and Managing Director of Falcon Investment Advisors, with more than three decades of experience across investment management, private client advisory, wealth structuring and regulated fund platforms.",
      "His career began in India's capital markets, where he developed a strong grounding in securities, market behaviour and investment discipline. He went on to hold senior investment and advisory roles across India and the Gulf before establishing Falcon in the United Arab Emirates in 2008 and later building the firm's Singapore presence.",
      "Sankara's work has focused on serving high-net-worth individuals, families and institutional clients, helping them design, structure and manage tailored investment and wealth solutions. His experience spans asset allocation, portfolio oversight, family office structuring, succession and legacy planning, risk mitigation, and the development of investment platforms for private clients and professional partners.",
      "At Falcon, Sankara leads the firm's client relationships, strategic partnerships and platform development. He combines relationship-led advisory with a practical understanding of cross-border wealth, regulated fund structures and the requirements of families and investors operating across Singapore, India and the Gulf.",
      "His background as a Chartered Accountant and Cost Accountant gives Falcon a strong foundation in financial discipline, governance and long-term capital stewardship.",
    ],
  },
  {
    name: "Lakshman Gosakan",
    title: "Co-Founder & Chief Investment Officer",
    bio: [
      "Lakshman Gosakan is a senior investment and financial management professional with more than three decades of experience across equity research, securities valuation, portfolio management and risk oversight.",
      "He has held senior roles across regional investment businesses, including Deputy General Manager at Transgulf Investment Holding Co SAOG in Oman. His career has combined investment analysis and portfolio construction with a strong focus on risk management, systems, compliance standards, audit oversight and institutional operating discipline.",
      "His expertise covers listed equities, securities valuation, portfolio structuring, investment process design and client mandate oversight. He brings a rigorous analytical framework to Falcon's investment activities, helping ensure that strategy selection, portfolio implementation and monitoring are supported by disciplined research, risk awareness and appropriate governance.",
      "At Falcon, Lakshman supports the firm's investment management function, portfolio construction and oversight processes. His role is central to the firm's disciplined approach to evaluating opportunities, managing investment mandates and maintaining the standards expected of a regulated fund management business.",
    ],
  },
];

const approachSteps = [
  {
    label: "Define",
    description: "Understanding client objectives, investment requirements, time horizon, liquidity needs and risk parameters.",
  },
  {
    label: "Structure",
    description: "Designing appropriate investment, wealth, family office or fund platform arrangements.",
  },
  {
    label: "Manage",
    description: "Implementing and overseeing mandates with disciplined selection, risk awareness and governance.",
  },
  {
    label: "Review",
    description: "Monitoring portfolios, structures and counterparties, with ongoing reporting and client communication.",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <Hero
        headline="Senior investment judgement, relationship-led advisory and disciplined oversight."
        breadcrumb="About Us / Leadership & Approach"
        bgImage="/images/singapore/cityscape-singapore-panoramic-night-concept.jpg"
      />

      {/* Leadership intro */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Leadership
          </h2>
          <p className="text-[#58595B] max-w-3xl leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            Falcon is led by senior investment and advisory professionals with deep experience across asset management,
            private client advisory, portfolio construction, risk oversight and regulated fund management. The firm's
            leadership brings together long-standing regional experience across India, the Gulf and Singapore, with a
            practical understanding of high-net-worth clients, family wealth, institutional investment structures and
            cross-border capital requirements.
          </p>
        </div>
      </section>

      {/* Leader profiles */}
      {leaders.map((leader, i) => (
        <section key={leader.name} className={`py-20 ${i % 2 === 0 ? "bg-[#F4F6F5]" : "bg-white"}`}>
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              {/* Name + title */}
              <div>
                <div
                  className="w-16 h-16 rounded-full bg-[#001C2D] flex items-center justify-center text-[#2FB88A] text-2xl mb-6"
                  style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
                >
                  {leader.name[0]}
                </div>
                <h3 className="text-[#001C2D] mb-2" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
                  {leader.name}
                </h3>
                <p
                  className="text-[#2FB88A] font-medium text-sm uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
                >
                  {leader.title}
                </p>
              </div>
              {/* Bio */}
              <div className="lg:col-span-2 space-y-5 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                {leader.bio.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container">
          <h2 className="text-[#001C2D] mb-6" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Our Approach
          </h2>
          <p className="text-[#58595B] max-w-2xl mb-14 leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            Falcon's approach is built around independent judgement, disciplined oversight and long-term alignment with
            clients and partners. The firm works with a focused group of clients, families and professional partners,
            allowing senior leadership to remain close to each mandate.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#C5CFD4]">
            {approachSteps.map((step) => (
              <div key={step.label} className="approach-step bg-white">
                <p className="approach-step-label">{step.label}</p>
                <p className="text-[#58595B] text-sm leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

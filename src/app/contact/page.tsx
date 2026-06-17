import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import NextImage from "next/image";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Falcon Investment Advisors in Singapore.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        headline="Get in touch."
        breadcrumb="Contact Us"
        subheadline="We welcome enquiries from eligible investors, investment partners, professional advisers and family office clients."
        bgImage="/images/singapore/merlion-statue-cityscape-singapore.jpg"
      />

      {/* ── Contact section ── */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: Office image card + details */}
          <div>
            {/* Singapore office image */}
            <div className="relative h-[280px] md:h-[340px] overflow-hidden mb-10">
              <NextImage
                src="/images/singapore/modern-building-singapore.jpg"
                alt="Singapore office"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-[#001C2D]/20" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span
                  className="inline-block bg-[#001C2D] text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5"
                  style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
                >
                  Singapore
                </span>
              </div>
            </div>

            <div className="space-y-5 text-[#58595B] leading-relaxed mb-10" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Falcon Investment Advisors welcomes initial enquiries from eligible investors, professional counterparties and investment partners. We ask that all initial contacts be made by email or through the enquiry form.</p>
              <p>All enquiries will be reviewed by a senior member of our team. We endeavour to respond to all appropriate enquiries within two business days.</p>
            </div>

            <div className="space-y-6 border-t border-[#C5CFD4] pt-8" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-2">Office Address</p>
                <p className="text-[#58595B] text-sm leading-relaxed">
                  Falcon Investment Advisors Pte. Ltd.<br />
                  Singapore
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-2">Email</p>
                <a href="mailto:enquiries@falconia.com" className="text-[#2FB88A] text-sm hover:underline">
                  enquiries@falconia.com
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-2">Regulation</p>
                <p className="text-[#58595B] text-sm leading-relaxed">
                  Licensed by the Monetary Authority of Singapore<br />
                  Capital Markets Services (CMS) Licence — Fund Management
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="bg-[#F4F6F5] p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-8" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              Send an Enquiry
            </p>
            <form className="space-y-6" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <div>
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-2">
                  Full Name <span className="text-[#2FB88A]">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full bg-white border border-[#C5CFD4] px-4 py-3 text-sm text-[#001C2D] placeholder-[#66686A] focus:outline-none focus:border-[#2FB88A] transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="organisation" className="block text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-2">
                  Organisation
                </label>
                <input
                  type="text"
                  id="organisation"
                  name="organisation"
                  className="w-full bg-white border border-[#C5CFD4] px-4 py-3 text-sm text-[#001C2D] placeholder-[#66686A] focus:outline-none focus:border-[#2FB88A] transition-colors"
                  placeholder="Your organisation (if applicable)"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-2">
                  Email Address <span className="text-[#2FB88A]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full bg-white border border-[#C5CFD4] px-4 py-3 text-sm text-[#001C2D] placeholder-[#66686A] focus:outline-none focus:border-[#2FB88A] transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="enquiry-type" className="block text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-2">
                  Nature of Enquiry <span className="text-[#2FB88A]">*</span>
                </label>
                <select
                  id="enquiry-type"
                  name="enquiry-type"
                  required
                  className="w-full bg-white border border-[#C5CFD4] px-4 py-3 text-sm text-[#001C2D] focus:outline-none focus:border-[#2FB88A] transition-colors appearance-none"
                >
                  <option value="">Select enquiry type</option>
                  <option value="fund-management">Fund Management</option>
                  <option value="wealth-management">Wealth Management</option>
                  <option value="family-office">Family Office Services</option>
                  <option value="fund-services">Fund Services / VCC</option>
                  <option value="strategies">Investment Strategies</option>
                  <option value="investment-partner">Investment Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-widest text-[#001C2D] mb-2">
                  Message <span className="text-[#2FB88A]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full bg-white border border-[#C5CFD4] px-4 py-3 text-sm text-[#001C2D] placeholder-[#66686A] focus:outline-none focus:border-[#2FB88A] transition-colors resize-none"
                  placeholder="Please briefly describe your enquiry and your background."
                />
              </div>
              <div className="pt-2">
                <button type="submit" className="btn-primary w-full justify-center">
                  Submit Enquiry
                </button>
              </div>
              <p className="text-xs text-[#66686A]">
                By submitting this form you confirm that you are a professional, institutional or accredited investor or are enquiring on behalf of such a person. Falcon does not provide services to retail investors.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ── Who We Work With ── */}
      <section className="py-20 bg-[#F4F6F5]">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <h2 className="text-[#001C2D]" style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}>
            Who We Work With
          </h2>
          <div className="space-y-4 text-[#58595B] leading-relaxed" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
            <p>Falcon Investment Advisors works with a select group of eligible clients and professional counterparties, including accredited investors, institutional investors, family offices, investment partners and professional advisers.</p>
            <p>Access to Falcon&apos;s services and any investment strategies or funds managed by Falcon is subject to applicable regulatory requirements, investor eligibility, suitability assessment, onboarding requirements and relevant documentation.</p>
            <p>If you are not sure whether you meet Falcon&apos;s eligibility criteria, please contact us and we will be happy to advise you.</p>
          </div>
        </div>
      </section>
    </>
  );
}

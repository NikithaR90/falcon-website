import Link from "next/link";

const navLinks = [
  { label: "About Us", href: "/about" },
  { label: "Leadership & Approach", href: "/about/leadership" },
  { label: "Strategies", href: "/strategies" },
  { label: "Regulation & Governance", href: "/regulation" },
  { label: "Why Singapore", href: "/regulation/why-singapore" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Fund Management", href: "/services/fund-management" },
  { label: "Wealth Management", href: "/services/wealth-management" },
  { label: "Family Office Services", href: "/services/family-office" },
  { label: "Fund Services", href: "/services/fund-services" },
];

const legalLinks = ["Privacy", "Disclaimer", "Terms & Conditions"];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/40 mb-5"
      style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
    >
      {children}
    </p>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm font-semibold text-white/60 hover:text-[#2FB88A] transition-colors duration-150 leading-relaxed"
        style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
      >
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#000D1A] text-white border-t-2 border-[#2FB88A]/40">
      {/* Main footer grid */}
      <div className="container py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand — spans 2 of 5 cols on desktop */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div
              className="text-2xl font-normal text-white mb-5"
              style={{ fontFamily: "var(--font-garamond,'EB Garamond',Georgia,serif)" }}
            >
              Falcon<span className="text-[#2FB88A] ml-1.5">IA</span>
            </div>
            <p className="text-sm leading-relaxed text-white/60 max-w-xs">
              Falcon Investment Advisors Pte. Ltd. is a Singapore-regulated investment management firm
              serving high-net-worth individuals, families, institutions and selected professional partners
              across Asia and beyond.
            </p>
          </div>

          {/* Links */}
          <div>
            <FooterHeading>Links</FooterHeading>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <FooterHeading>Our Services</FooterHeading>
            <ul className="space-y-3">
              {serviceLinks.map((l) => (
                <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
              ))}
            </ul>
          </div>

          {/* Contact & Regulatory */}
          <div>
            <FooterHeading>Contact</FooterHeading>
            <div className="space-y-2 text-sm font-semibold text-white/60 mb-8" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Falcon Investment Advisors Pte. Ltd.</p>
              <p>Singapore</p>
              <Link
                href="/contact"
                className="inline-block text-[#2FB88A] hover:text-white transition-colors duration-150 mt-1"
                style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
              >
                Contact Us →
              </Link>
            </div>

            <FooterHeading>Regulatory</FooterHeading>
            <div className="text-xs font-semibold text-white/50 leading-relaxed space-y-1" style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}>
              <p>Capital Markets Services Licence</p>
              <p>Fund Management</p>
              <p>Monetary Authority of Singapore</p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p
            className="text-xs text-white/35"
            style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
          >
            © 2025 Falcon Investment Advisors Pte. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {legalLinks.map((item) => (
              <Link
                key={item}
                href="/contact"
                className="text-xs text-white/35 hover:text-white/60 transition-colors duration-150"
                style={{ fontFamily: "var(--font-barlow,Barlow,sans-serif)" }}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

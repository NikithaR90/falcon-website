"use client";

import { useState } from "react";
import Link from "next/link";

const nav = [
  { label: "About Us", href: "/about", children: [
    { label: "About Us", href: "/about" },
    { label: "Leadership & Approach", href: "/about/leadership" },
  ]},
  { label: "Our Services", href: "/services", children: [
    { label: "Our Services", href: "/services" },
    { label: "Fund Management", href: "/services/fund-management" },
    { label: "Wealth Management", href: "/services/wealth-management" },
    { label: "Family Office Services", href: "/services/family-office" },
    { label: "Fund Services", href: "/services/fund-services" },
  ]},
  { label: "Strategies", href: "/strategies", children: [
    { label: "Strategies", href: "/strategies" },
    { label: "Oakstone Property Secured Income", href: "/strategies/oakstone-property-secured-income" },
    { label: "Oakstone Development Income", href: "/strategies/oakstone-development-income" },
  ]},
  { label: "Regulation & Governance", href: "/regulation", children: [
    { label: "Regulation & Governance", href: "/regulation" },
    { label: "Why Singapore", href: "/regulation/why-singapore" },
  ]},
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#001C2D]" style={{ minHeight: "80px" }}>
      <div className="container flex items-center justify-between" style={{ minHeight: "80px" }}>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div
            className="text-white font-normal"
            style={{ fontFamily: "var(--font-garamond, 'EB Garamond', Georgia, serif)", fontSize: "1.5rem", letterSpacing: "0.01em" }}
          >
            Falcon<span style={{ color: "#2FB88A", marginLeft: "6px" }}>IA</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <div key={item.href} className="nav-item">
              <Link
                href={item.href}
                className="flex items-center gap-1 px-4 py-6 text-sm text-white hover:text-[#2FB88A] transition-colors duration-150"
                style={{ fontFamily: "var(--font-barlow, Barlow, sans-serif)", fontSize: "0.9375rem" }}
              >
                {item.label}
                {item.children && (
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="mt-px opacity-60">
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </Link>
              {item.children && (
                <div className="nav-dropdown">
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="/contact"
            className="ml-4 px-4 py-2 text-sm font-medium transition-colors duration-150"
            style={{ fontFamily: "var(--font-barlow, Barlow, sans-serif)", fontSize: "0.9375rem", color: "#FF4444" }}
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-200 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#001C2D] border-t border-white/10 pb-4">
          {nav.map((item) => (
            <div key={item.href}>
              <button
                className="w-full flex items-center justify-between px-5 py-3 text-white text-sm hover:text-[#2FB88A] transition-colors"
                style={{ fontFamily: "var(--font-barlow, Barlow, sans-serif)" }}
                onClick={() => setOpenDropdown(openDropdown === item.href ? null : item.href)}
              >
                {item.label}
                {item.children && (
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={`transition-transform ${openDropdown === item.href ? "rotate-180" : ""}`}>
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
              {item.children && openDropdown === item.href && (
                <div className="bg-[#00162A] py-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-8 py-2.5 text-sm text-white/70 hover:text-[#2FB88A] transition-colors"
                      style={{ fontFamily: "var(--font-barlow, Barlow, sans-serif)" }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="/contact"
            className="block px-5 py-3 text-sm font-medium"
            style={{ fontFamily: "var(--font-barlow, Barlow, sans-serif)", color: "#FF4444" }}
            onClick={() => setMobileOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}

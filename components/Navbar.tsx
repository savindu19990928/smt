"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { COMPANY_INFO, NAV_ITEMS } from "@/lib/site-data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    const raf = window.requestAnimationFrame(updateScroll);
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${scrolled || menuOpen
        ? "bg-white/95 backdrop-blur-md border-b border-[#E2E6ED]"
        : "bg-[#FAFAFB]/88 backdrop-blur-md border-b border-[#E2E6ED]/70"
        }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-[44px] items-center rounded-lg focus-visible:outline-offset-4"
          aria-label="Smart Metro Tech — Back to top"
        >
          <BrandLogo variant="light" size="sm" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#4B5565] transition-colors duration-150 hover:text-[#11141B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={COMPANY_INFO.contact.phoneHref}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-sm font-medium text-[#11141B] transition-colors duration-150 hover:bg-[#F2F4F7]"
          >
            <Phone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            <span>{COMPANY_INFO.contact.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className="group inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#11141B] px-4.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB]"
          >
            Contact Us
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile-first compact actions */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={COMPANY_INFO.contact.phoneHref}
            aria-label={`Call Smart Metro Tech at ${COMPANY_INFO.contact.phoneDisplay}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E6ED] bg-white text-[#11141B] transition-colors hover:bg-[#F2F4F7]"
          >
            <Phone className="h-[18px] w-[18px] text-[#2563EB]" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E2E6ED] bg-white text-[#11141B] transition-colors hover:bg-[#F2F4F7]"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <div
        id="mobile-nav-drawer"
        hidden={!menuOpen}
        className="lg:hidden border-t border-[#E2E6ED] bg-white px-4 pb-6 pt-3 shadow-[0_24px_48px_-24px_rgba(17,20,27,0.22)]"
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-between rounded-xl px-3.5 text-[16px] font-medium text-[#11141B] transition-colors hover:bg-[#F2F4F7] hover:text-[#2563EB]"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-4 w-4 text-[#5E697A]" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E2E6ED] pt-4">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#11141B] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={COMPANY_INFO.contact.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E2E6ED] bg-[#FAFAFB] px-4 text-sm font-semibold text-[#11141B] hover:bg-[#F2F4F7]"
            >
              <Phone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              {COMPANY_INFO.contact.phoneDisplay}
            </a>
            <a
              href={COMPANY_INFO.contact.infoEmailHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E2E6ED] bg-white px-4 text-sm font-semibold text-[#11141B] hover:bg-[#F2F4F7]"
            >
              <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

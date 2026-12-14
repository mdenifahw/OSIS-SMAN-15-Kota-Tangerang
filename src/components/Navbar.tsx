"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#beranda");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      if (!isHome) return;
      const hashLinks = siteConfig.navLinks
        .filter((l) => l.href.startsWith("#"))
        .map((l) => l.href.replace("#", ""));

      let current = "#beranda";
      for (const id of hashLinks) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            current = `#${id}`;
          }
        }
      }
      setActiveHash(current);
    };

    handleScroll();
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mobileOpen, isHome]);

  const resolveHref = (href: string) => {
    if (!href.startsWith("#")) return href;
    if (isHome || href === "#kontak") return href;
    return `/${href}`;
  };

  const isLinkActive = (href: string) => {
    if (!href.startsWith("#")) {
      return pathname === href;
    }
    return isHome && activeHash === href;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm"
          : "bg-white border-b border-slate-100"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          {/* Official OSIS Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-[#0B213F] shrink-0"
          >
            <img
              src={siteConfig.brand.logo}
              alt={siteConfig.brand.logoAlt}
              width={40}
              height={48}
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-xs"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-base sm:text-[17px] font-extrabold tracking-tight text-[#0B213F]">
                {siteConfig.brand.shortName}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                {siteConfig.brand.subName}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-7">
            <ul className="flex items-center gap-1">
              {siteConfig.navLinks.map((link) => {
                const isActive = isLinkActive(link.href);
                const targetHref = resolveHref(link.href);
                return (
                  <li key={link.label}>
                    <Link
                      href={targetHref}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                        isActive
                          ? "text-blue-600 bg-blue-50/70"
                          : "text-slate-600 hover:text-[#0B213F] hover:bg-slate-50"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-blue-600"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <a
              href={siteConfig.headerCta.href}
              className="group inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B213F] px-4.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-600 transition-all duration-200 whitespace-nowrap"
            >
              <span>{siteConfig.headerCta.label}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2.5 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navigasi Mobile"
          className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-md px-4 py-4 shadow-xl"
        >
          <ul className="flex flex-col space-y-1.5">
            {siteConfig.navLinks.map((link) => {
              const isActive = isLinkActive(link.href);
              const targetHref = resolveHref(link.href);
              return (
                <li key={link.label}>
                  <Link
                    href={targetHref}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    )}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href={siteConfig.headerCta.href}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B213F] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
              >
                <span>{siteConfig.headerCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

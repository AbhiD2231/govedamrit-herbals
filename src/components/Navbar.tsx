
"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
   { name: "Our Team", href: "/doctors" },
    { name: "About Us", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#1F4E37]/10 bg-[#F7F7F2]/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-8">

        {/* LOGO */}
        <a href="#home" className="flex shrink-0 items-center gap-2 md:gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full md:h-12 md:w-12">
            <Image
              src="/images/logo.png"
              alt="GoVedAmrit Herbals Logo"
              fill
              priority
              sizes="48px"
              className="object-contain"
            />
          </div>

          <div>
            <h1 className="text-base font-bold tracking-wide text-[#1F4E37] md:text-lg">
              GoVedAmrit
            </h1>
            <p className="text-[10px] tracking-[3px] text-[#C9A227] md:text-xs">
              HERBALS
            </p>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#1F4E37] transition hover:text-[#C9A227]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* DESKTOP ENQUIRY BUTTON */}
        <a
          href="#contact"
          className="hidden rounded-full bg-[#1F4E37] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#C9A227] hover:text-[#173B2B] md:inline-flex"
        >
          Enquire Now
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F4E37]/20 text-[#1F4E37] md:hidden"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav className="border-t border-[#1F4E37]/10 bg-[#F7F7F2] px-5 py-4 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-[#1F4E37] transition hover:bg-[#1F4E37]/10 hover:text-[#C9A227]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-[#1F4E37] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#C9A227] hover:text-[#173B2B]"
            >
              Enquire Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

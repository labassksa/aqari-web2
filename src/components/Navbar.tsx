"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { key: "home", href: "/" },
  { key: "listings", href: "/listings", label: "العقارات" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
  { key: "privacy", href: "/privacy-policy" },
  { key: "terms", href: "/terms" },
];

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function toggleLocale() {
    router.replace(pathname, { locale: locale === "ar" ? "en" : "ar" });
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl font-black text-[#F5A623] tracking-tight">
            أقورا
          </span>
          <span className="hidden sm:block text-xs text-gray-400 border-l border-gray-200 pl-2 ml-1 leading-tight">
            Aqora
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.key}>
              <Link
                href={link.href}
                className="text-sm text-gray-600 hover:text-[#F5A623] transition-colors font-medium"
              >
                {link.label ?? t(link.key)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={toggleLocale}
            className="text-sm px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-[#F5A623] hover:text-[#F5A623] transition-all font-medium"
          >
            {locale === "ar" ? "EN" : "عربي"}
          </button>

          {/* Download CTA */}
          <a
            href="#download"
            className="hidden sm:inline-flex items-center gap-1 bg-[#F5A623] hover:bg-[#E09400] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
          >
            {t("download")}
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-1.5 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="text-base text-gray-700 hover:text-[#F5A623] font-medium py-1"
              onClick={() => setOpen(false)}
            >
              {link.label ?? t(link.key)}
            </Link>
          ))}
          <a
            href="#download"
            className="mt-2 inline-flex justify-center bg-[#F5A623] hover:bg-[#E09400] text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-colors"
            onClick={() => setOpen(false)}
          >
            {t("download")}
          </a>
        </div>
      )}
    </header>
  );
}

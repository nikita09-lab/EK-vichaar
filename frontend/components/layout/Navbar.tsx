"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { navCategories, socialLinks } from "@/lib/constants";
import type { Lang } from "@/lib/types";

const langLabels: Record<Lang, string> = { hi: "हिंदी", mr: "मराठी", en: "EN" };

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  return (
    <nav className="bg-white border-b-2 border-zinc-900 sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 flex items-center justify-between h-16">
        {/* Logo + Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="relative w-9 h-9 rounded-full overflow-hidden">
            <Image src="/images/logo.png" alt="Ek Vicharr" fill sizes="36px" className="object-cover" />
          </div>
          <span className="font-['Noto_Sans_Devanagari',_sans-serif] text-xl font-black text-zinc-900 tracking-tight uppercase leading-none hidden sm:block">
            Ek Vicharr
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navCategories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`}
              className="font-['Inter'] text-[13px] font-bold text-zinc-800 uppercase tracking-wide hover:text-[#a51c1c] transition-colors border-b-2 border-transparent hover:border-[#a51c1c] pb-0.5">
              {t(cat.labelHi, cat.labelMr, cat.labelEn)}
            </Link>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div className="relative">
            <button onClick={() => setLangOpen(v => !v)}
              className="font-['Inter'] text-[12px] font-bold text-[#a51c1c] border border-[#a51c1c] px-2.5 py-1 hover:bg-[#fff0ee] transition-colors flex items-center gap-1">
              {langLabels[lang]}
              <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor"><path d="M6 8L1 3h10z"/></svg>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border-2 border-zinc-900 z-50 min-w-[90px] shadow-[4px_4px_0_#1a1a1a]">
                {(["hi", "mr", "en"] as Lang[]).map((l) => (
                  <button key={l} onClick={() => { setLang(l); setLangOpen(false); }}
                    className={`w-full text-left px-3 py-2 font-['Inter'] text-[12px] font-bold uppercase tracking-wide transition-colors ${lang === l ? "bg-[#a51c1c] text-white" : "text-zinc-900 hover:bg-[#fff0ee]"}`}>
                    {langLabels[l]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Social icons */}
          <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer"
            className="hidden lg:flex w-8 h-8 items-center justify-center text-zinc-500 hover:text-[#a51c1c] transition-colors" aria-label="Twitter">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.736-8.834L1.254 2.25H8.08l4.262 5.636 5.902-5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer"
            className="hidden lg:flex w-8 h-8 items-center justify-center text-zinc-500 hover:text-[#a51c1c] transition-colors" aria-label="Instagram">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>

          {/* Search */}
          <button aria-label="Search" className="text-zinc-600 hover:text-[#a51c1c] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </button>

          {/* Mobile hamburger */}
          <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setMobileOpen(v => !v)} aria-label="Menu">
            <span className={`block w-5 h-0.5 bg-zinc-900 transition-transform duration-200 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}/>
            <span className={`block w-5 h-0.5 bg-zinc-900 transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`}/>
            <span className={`block w-5 h-0.5 bg-zinc-900 transition-transform duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}/>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white">
          {navCategories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} onClick={() => setMobileOpen(false)}
              className="block px-6 py-3 font-['Inter'] text-sm font-bold text-zinc-800 uppercase tracking-wide border-b border-zinc-100 hover:bg-[#fff0ee] hover:text-[#a51c1c] transition-colors">
              {t(cat.labelHi, cat.labelMr, cat.labelEn)}
            </Link>
          ))}
          <div className="flex gap-3 px-6 py-3">
            {(["hi", "mr", "en"] as Lang[]).map((l) => (
              <button key={l} onClick={() => { setLang(l); setMobileOpen(false); }}
                className={`font-['Inter'] text-[11px] font-bold uppercase px-3 py-1 border transition-colors ${lang === l ? "bg-[#a51c1c] text-white border-[#a51c1c]" : "border-zinc-300 text-zinc-700"}`}>
                {langLabels[l]}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

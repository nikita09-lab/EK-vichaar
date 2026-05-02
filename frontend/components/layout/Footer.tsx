"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { navCategories, socialLinks } from "@/lib/constants";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-zinc-900 border-t-4 border-[#a51c1c]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image src="/images/logo.png" alt="Ek Vicharr" fill sizes="40px" className="object-cover"/>
              </div>
              <span className="font-['Noto_Sans_Devanagari',_sans-serif] text-lg font-black text-white tracking-tight uppercase">
                Ek Vicharr
              </span>
            </Link>
            <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-sm text-zinc-400 leading-relaxed">
              {t(
                "समाज, संस्कृति और बदलाव पर प्रामाणिक संवाद।",
                "समाज, संस्कृती आणि बदलावर प्रामाणिक संवाद.",
                "Authentic conversation on society, culture and change."
              )}
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-['Inter'] text-[11px] font-black uppercase tracking-widest text-zinc-500 mb-4">
              {t("विभाग", "विभाग", "Categories")}
            </h3>
            <ul className="space-y-2">
              {navCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/category/${cat.slug}`}
                    className="font-['Inter'] text-sm text-zinc-400 hover:text-white transition-colors">
                    {t(cat.labelHi, cat.labelMr, cat.labelEn)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-['Inter'] text-[11px] font-black uppercase tracking-widest text-zinc-500 mb-4">
              {t("त्वरित लिंक", "त्वरित दुवे", "Quick Links")}
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/about", hi: "हमारे बारे में", mr: "आमच्याबद्दल", en: "About Us" },
                { href: "/careers", hi: "करियर", mr: "करिअर", en: "Careers" },
                { href: "/admin", hi: "एडमिन", mr: "अॅडमिन", en: "Admin" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-['Inter'] text-sm text-zinc-400 hover:text-white transition-colors">
                    {t(l.hi, l.mr, l.en)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-['Inter'] text-[11px] font-black uppercase tracking-widest text-zinc-500 mb-4">
              {t("सोशल मीडिया", "सोशल मीडिया", "Follow Us")}
            </h3>
            <div className="flex flex-col gap-2">
              {[
                { href: socialLinks.instagram, label: "Instagram", icon: "📸" },
                { href: socialLinks.facebook, label: "Facebook", icon: "👥" },
                { href: socialLinks.twitter, label: "X (Twitter)", icon: "🐦" },
                { href: socialLinks.youtube, label: "YouTube", icon: "▶️" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="font-['Inter'] text-sm text-zinc-400 hover:text-[#ef4444] transition-colors flex items-center gap-2">
                  <span>{s.icon}</span>{s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-zinc-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-['Inter'] text-[11px] uppercase tracking-widest text-zinc-500">
            © 2026 Ek Vicharr. {t("सर्वाधिकार सुरक्षित।", "सर्व हक्क राखीव.", "All rights reserved.")}
          </p>
          <p className="font-['Inter'] text-[11px] uppercase tracking-widest text-[#ef4444]">
            Digital Journalism with Traditional Gravity.
          </p>
        </div>
      </div>
    </footer>
  );
}

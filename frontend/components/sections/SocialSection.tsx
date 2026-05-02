"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { socialLinks } from "@/lib/constants";

const platforms = [
  {
    name: "Instagram",
    handle: "@ekvicharrr",
    href: socialLinks.instagram,
    color: "from-purple-500 via-pink-500 to-orange-400",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
    descHi: "Instagram पर हमें फॉलो करें और ताज़ा अपडेट पाएं।",
    descMr: "Instagram वर आम्हाला फॉलो करा आणि ताजे अपडेट मिळवा.",
    descEn: "Follow us on Instagram for the latest updates and stories.",
  },
  {
    name: "Facebook",
    handle: "एक विचार",
    href: socialLinks.facebook,
    color: "from-blue-600 to-blue-800",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    descHi: "Facebook पर हमारे पेज को लाइक करें।",
    descMr: "Facebook वर आमचे पेज लाइक करा.",
    descEn: "Like our Facebook page for community discussions.",
  },
  {
    name: "X (Twitter)",
    handle: "@ek_vicharrr_",
    href: socialLinks.twitter,
    color: "from-zinc-700 to-zinc-900",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.736-8.834L1.254 2.25H8.08l4.262 5.636 5.902-5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    descHi: "Twitter पर हमें फॉलो करें — ताज़ा खबरें सबसे पहले।",
    descMr: "Twitter वर आम्हाला फॉलो करा — ताज्या बातम्या सर्वप्रथम.",
    descEn: "Follow us on X for breaking news and live updates.",
  },
];

export default function SocialSection() {
  const { t } = useLanguage();

  return (
    <section className="my-14">
      <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.4 }}
        className="flex items-center gap-4 mb-8">
        <h2 className="font-['Noto_Sans_Devanagari',_sans-serif] text-[28px] font-black text-zinc-900">
          {t("हमसे जुड़ें", "आमच्याशी जोडा", "Follow Us")}
        </h2>
        <div className="flex-1 h-0.5 bg-zinc-200"/>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {platforms.map((p, i) => (
          <motion.a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
            className="group border-2 border-zinc-900 bg-white hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1a1a] transition-all duration-200 block overflow-hidden">
            {/* Gradient header */}
            <div className={`bg-gradient-to-r ${p.color} p-5 flex items-center gap-3 text-white`}>
              {p.icon}
              <div>
                <div className="font-['Inter'] text-sm font-black">{p.name}</div>
                <div className="font-['Inter'] text-xs opacity-80">{p.handle}</div>
              </div>
              <svg className="w-4 h-4 ml-auto opacity-70 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M7 17L17 7M7 7h10v10"/>
              </svg>
            </div>
            {/* Description */}
            <div className="p-4">
              <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[15px] text-zinc-600 leading-relaxed">
                {t(p.descHi, p.descMr, p.descEn)}
              </p>
              <span className="inline-block mt-3 font-['Inter'] text-[11px] font-black uppercase tracking-widest text-[#a51c1c] border border-[#a51c1c] px-2 py-1 group-hover:bg-[#a51c1c] group-hover:text-white transition-colors">
                {t("अभी फॉलो करें", "आत्ता फॉलो करा", "Follow Now")} →
              </span>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Twitter embed */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8 border-2 border-zinc-900 bg-white overflow-hidden">
        <div className="p-4 border-b-2 border-zinc-900 flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.736-8.834L1.254 2.25H8.08l4.262 5.636 5.902-5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          <span className="font-['Inter'] text-[12px] font-black uppercase tracking-widest">{t("ताज़ा ट्वीट्स", "ताजे ट्विट्स", "Latest Tweets")}</span>
        </div>
        <div className="p-4">
          <a className="twitter-timeline" data-height="400" data-theme="light"
            data-chrome="noheader nofooter noborders" href="https://twitter.com/ek_vicharrr_">
            {t("ट्वीट्स लोड हो रहे हैं...", "ट्विट्स लोड होत आहेत...", "Loading tweets...")}
          </a>
          {/* Twitter widget script loaded lazily */}
          <script async src="https://platform.twitter.com/widgets.js"/>
        </div>
      </motion.div>
    </section>
  );
}

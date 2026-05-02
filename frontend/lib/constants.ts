import type { NavCategory, EkVicharrQuote } from "./types";

export const navCategories: NavCategory[] = [
  { labelHi: "राजनीति", labelMr: "राजकारण", labelEn: "Politics", slug: "politics" },
  { labelHi: "स्थानीय", labelMr: "स्थानिक", labelEn: "Local", slug: "local" },
  { labelHi: "मनोरंजन", labelMr: "मनोरंजन", labelEn: "Entertainment", slug: "entertainment" },
  { labelHi: "खेल", labelMr: "क्रीडा", labelEn: "Sports", slug: "sports" },
];

export const ekVicharrOfTheDay: EkVicharrQuote = {
  quoteHi: "लोकतंत्र केवल मत देने का अधिकार नहीं है; यह गरिमा के साथ जीने का अधिकार है।",
  quoteMr: "लोकशाही म्हणजे केवळ मत देण्याचा अधिकार नाही; ते सन्मानाने जगण्याचा अधिकार आहे.",
  quoteEn: "Democracy is not just the right to vote; it is the right to live in dignity.",
  attribution: "— Dr. B.R. Ambedkar",
  date: "2 May 2026",
};

export const breakingHeadlines: Record<"hi" | "mr" | "en", string[]> = {
  hi: [
    "महाराष्ट्र में विधानसभा चुनाव की घोषणा",
    "सुप्रीम कोर्ट ने अभिव्यक्ति की स्वतंत्रता पर ऐतिहासिक फैसला सुनाया",
    "केंद्रीय बजट 2026: कृषि क्षेत्र को ₹2 लाख करोड़ का आवंटन",
  ],
  mr: [
    "महाराष्ट्र विधानसभा निवडणुकीची घोषणा",
    "सर्वोच्च न्यायालयाने अभिव्यक्ती स्वातंत्र्यावर ऐतिहासिक निकाल दिला",
    "केंद्रीय अर्थसंकल्प २०२६: कृषी क्षेत्राला ₹२ लाख कोटींची तरतूद",
  ],
  en: [
    "Maharashtra Assembly polls announced — Election Commission confirms date",
    "Supreme Court delivers landmark free-speech ruling, strikes down sedition law",
    "Union Budget 2026: ₹2 lakh crore allocated for agriculture sector",
  ],
};

export const socialLinks = {
  instagram: "https://www.instagram.com/ekvicharrr/",
  facebook: "https://www.facebook.com/people/एक-विचार/61563964689569/",
  twitter: "https://x.com/ek_vicharrr_",
  youtube: "https://www.youtube.com/@ekvicharr",
};

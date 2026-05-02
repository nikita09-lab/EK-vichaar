// ─── Types ────────────────────────────────────────────────────────────────────

export interface Article {
  id: string;
  slug: string;
  title: string;
  titleHindi?: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  imageUrl: string;
  imageAlt: string;
  author: string;
  publishedAt: string;
  readingTime: number;
  featured?: boolean;
  content?: string;
}

export interface EkVicharr {
  quote: string;
  quoteHindi: string;
  attribution: string;
  date: string;
}

// ─── Ek Vicharr of the Day ────────────────────────────────────────────────────

export const ekVicharrOfTheDay: EkVicharr = {
  quote:
    "Democracy is not just the right to vote; it is the right to live in dignity.",
  quoteHindi:
    "लोकतंत्र केवल मत देने का अधिकार नहीं है; यह गरिमा के साथ जीने का अधिकार है।",
  attribution: "— Dr. B.R. Ambedkar",
  date: "2 May 2026",
};

// ─── Breaking News Ticker ─────────────────────────────────────────────────────

export const breakingHeadlines = [
  "महाराष्ट्र में विधानसभा चुनाव की घोषणा — Election Commission announces Maharashtra Assembly polls",
  "सुप्रीम कोर्ट ने अभिव्यक्ति की स्वतंत्रता पर ऐतिहासिक फैसला सुनाया — Supreme Court delivers landmark free-speech ruling",
  "केंद्रीय बजट 2026: कृषि क्षेत्र को ₹2 लाख करोड़ का आवंटन — Union Budget 2026: ₹2 lakh crore for agriculture",
];

// ─── Navigation Categories ────────────────────────────────────────────────────

export const navCategories = [
  { label: "राजनीति / Politics", slug: "politics" },
  { label: "स्थानीय / Local", slug: "local" },
  { label: "मनोरंजन / Entertainment", slug: "entertainment" },
  { label: "खेल / Sports", slug: "sports" },
];

// ─── Articles ─────────────────────────────────────────────────────────────────

export const articles: Article[] = [
  // ── Featured (hero) ────────────────────────────────────────────────────────
  {
    id: "1",
    slug: "major-policy-shifts-regional-elections",
    title: "Major Policy Shifts Announced Ahead of Upcoming Regional Elections",
    titleHindi: "आगामी क्षेत्रीय चुनावों से पहले बड़े नीतिगत बदलावों की घोषणा",
    excerpt:
      "In a surprising move today, key legislative changes were pushed through, setting a new tone for the impending electoral battles across key states. Analysts predict significant voter realignment.",
    category: "National Assembly",
    categorySlug: "politics",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZdF5tb684lsgcypb_fEdnN0gqy7-F3gHF5uVXXMi1S4u7-korA0S0ysy4Tym5SBmgB8F-L74VaPOXGXdNgJzTcZvKkT8arq8A1TM2xx-VGHgvNlwHbMS9mfV82qTexE4lS-eaXF7FsXIfHfvy-fC54PVIJUzgCiWw8M8xBrPReTGk3M1n32Vg-i_tN4x1716v_fSUCqdup7AMO_7yZEaIJD7Suy7mMtYhDy-N6gxJ2ZqjYgjIeDN0aJsOiefrCFMikWUqHfRiEeKn",
    imageAlt: "A wide, dynamic shot of a bustling political assembly hall",
    author: "Special Correspondent",
    publishedAt: "2 Hours Ago",
    readingTime: 5,
    featured: true,
    content: `In a surprising move today, key legislative changes were pushed through the National Assembly, setting a new tone for the impending electoral battles across key states. Senior ministers from the ruling coalition confirmed that the proposed amendments will come into effect before the model code of conduct kicks in.

Analysts predict significant voter realignment across the major battleground states. Political observers note that this is a deliberate strategy to consolidate support among rural constituencies ahead of what promises to be a fiercely contested election cycle.

The opposition has called for an emergency session of Parliament to debate the changes, describing the move as "unconstitutional overreach." Street protests were reported in three state capitals by evening.`,
  },
  // ── Grid Cards ─────────────────────────────────────────────────────────────
  {
    id: "2",
    slug: "opposition-leaders-rally-economic-reforms",
    title: "Opposition Leaders Rally in Capital Demanding Immediate Economic Reforms",
    titleHindi: "विपक्षी नेताओं की राजधानी में रैली, तत्काल आर्थिक सुधारों की मांग",
    excerpt:
      "Thousands gathered as opposition parties united under a single banner demanding urgent economic policy overhaul from the central government.",
    category: "State Politics",
    categorySlug: "politics",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA1BBRCoKJe7MtcOZ6gHlDtmgLZJ1SuC15uYxl_xVDNt9Z7O37wQy5-NEjrGkqW1pQ7VwXC8Jr0EIpIX2NE-nYDZG3MEOa-nupGp-VCZwZpOKWVCI3Ek4fb_yMBr7BRZ79kGmPa-_4EBPWtzOhz_K6SUlHj54TjBCHp4i9bsvSTMVAac_p4wTFQD0AUPJr1dh8jfNH4S4HhyRyruckvLtS3p4pgZoi6rGT0ocLA6xLhwPE6zQMme2hlalC83jvXAZv6k1BSsSL9Blg9",
    imageAlt: "A heated political debate behind a wooden podium",
    author: "Priya Nair",
    publishedAt: "4 Hours Ago",
    readingTime: 4,
    content: `Thousands of supporters converged on Jantar Mantar in the capital today as opposition parties came together under the banner of "Jan Andolan" to demand immediate economic reforms. Leaders from seven major parties addressed the gathering, calling for a rollback of fuel price hikes and increased minimum support prices for farmers.`,
  },
  {
    id: "3",
    slug: "new-tax-proposals-industrial-resistance",
    title: "New Tax Proposals Face Resistance from Key Industrial Sectors",
    titleHindi: "नए कर प्रस्तावों का प्रमुख औद्योगिक क्षेत्रों में विरोध",
    excerpt:
      "Industry bodies have formally written to the Finance Ministry opposing the newly tabled GST amendments, warning of job losses.",
    category: "Economy & Policy",
    categorySlug: "politics",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3NumDwuOLDJ3QcSooG0-oFvHSSTc3OgAtLhjVlvaF5FuaWq8z2wzPfDws-Ju16rPwjJLaQXMMhonQ270NaL3YFw_81rYEp50OX2xEZzqdP2OyUWadsYawx-CFFs_MiKmRvUpdDBKYW0S2AITBhSIkZqgJ8cACLoowaVr4WPfD8FNch9nMLjVPS_q4EFpKFDhYOFP5KbJ2UXJzMRpwwNY5i6OIt7Ds0gZ0aQR1ZHAoRD0w_-sH7yHWpRvW-Hc-mNjaTAsFrscJeJjr",
    imageAlt: "Policy documents and financial reports on a desk",
    author: "Rohan Mehta",
    publishedAt: "5 Hours Ago",
    readingTime: 3,
    content: `The Confederation of Indian Industry and the Federation of Indian Chambers of Commerce have submitted a joint memorandum to the Finance Ministry expressing strong reservations about the newly proposed GST amendment bill. The chambers argue that the bill, if passed in its current form, could result in over two lakh job losses across the MSME sector.`,
  },
  {
    id: "4",
    slug: "voter-turnout-northern-districts",
    title: "Voter Turnout Exceeds Expectations in Northern Districts",
    titleHindi: "उत्तरी जिलों में मतदान प्रतिशत अनुमान से अधिक",
    excerpt:
      "Election officials report a record 78% voter participation across 12 northern districts, defying pre-poll predictions of low engagement.",
    category: "Elections",
    categorySlug: "politics",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBeRFCUb2HV8HzIIPrNsvzNXxlhuTzkdxSVK2wuL5KH566y_3MLMNaJrxC4imdj9BMW9HaQ1nZXThwXJ94ws6Jsn0rHa_ST8SuKQZJxAmT8YUBbViT2ljioCwoemnufyiWW-u0lEotoFRAUyv-m8xshGPfAwTMz_8BYWMa-YNKqcDYYJfMoRxU9G_G6mu-lIOhL_qJFNDe9UE1rNPbOdsobqSxiJNoVxLJqddl5bOUaKr_nN0MZwmTnP0ctvGDwEVcGMJRx0_NB2cXS",
    imageAlt: "A dense crowd at an outdoor political rally",
    author: "Sunita Kulkarni",
    publishedAt: "8 Hours Ago",
    readingTime: 3,
    content: `Election Commission officials expressed satisfaction Thursday as final voter turnout figures from the northern districts came in at a historic 78%, nearly 14 percentage points higher than the 2021 state elections. Officials attributed the surge to extensive voter awareness campaigns and improved polling booth infrastructure.`,
  },
  {
    id: "5",
    slug: "coalition-governments-changing-landscape",
    title: "The Changing Landscape of Coalition Governments",
    titleHindi: "गठबंधन सरकारों का बदलता परिदृश्य",
    excerpt:
      "An in-depth analysis of how recent alliances are reshaping traditional power structures and what it means for long-term governance stability.",
    category: "Editorial",
    categorySlug: "politics",
    imageUrl: "",
    imageAlt: "",
    author: "Chief Editor",
    publishedAt: "Yesterday",
    readingTime: 7,
    content: `The architecture of Indian coalition politics has always been fluid, but the tremors of the last eighteen months have fundamentally altered its tectonic plates. Where once regional satraps merely lent their numbers to a national coalition, today they dictate its agenda.`,
  },
  {
    id: "6",
    slug: "bilateral-talks-trade-agreements",
    title: "Bilateral Talks Conclude with New Trade Agreements",
    titleHindi: "द्विपक्षीय वार्ता नए व्यापार समझौतों के साथ संपन्न",
    excerpt:
      "Two-day diplomatic summit yields landmark trade and defence cooperation pacts that analysts say will reshape regional geopolitics.",
    category: "Foreign Affairs",
    categorySlug: "politics",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_WbxPm9bqPbceAULeh8OezXKxUMh8P0Z_18C3Z8WVbhGI5ancDZQDU6WpIyMPmXZAqvNiD-kd1aNKmevLvACRMlgdsUNcUo-AwtcJxQOkKhPplevHScenQRByAx-mLApAhPH1vIoYHL4WOqYpuRtIthnpypmx7xbGpDOnyrhQqOsrHJV-IqiBF6l3lKUAYrEhgskr3DXtBFjsNYRqralcjVyHIEWwG022W3PxKXEAmzLg8kAb6-ZJO32wFKp6AJVgvkyRIi1JDfpI",
    imageAlt: "Flags of multiple nations in front of a modern building",
    author: "Arjun Sharma",
    publishedAt: "Yesterday",
    readingTime: 4,
    content: `Foreign Secretary-level talks concluded in New Delhi with the signing of three landmark agreements covering trade facilitation, defence technology transfer, and cultural exchange. Both delegations described the outcome as a "new chapter" in bilateral relations.`,
  },
  {
    id: "7",
    slug: "supreme-court-free-speech-ruling",
    title: "Supreme Court Issues Landmark Ruling on Freedom of Speech Cases",
    titleHindi: "सुप्रीम कोर्ट ने अभिव्यक्ति की स्वतंत्रता पर ऐतिहासिक फैसला सुनाया",
    excerpt:
      "A five-judge constitutional bench rules that sedition law in its current form is unconstitutional, directing Parliament to legislate afresh.",
    category: "Judiciary",
    categorySlug: "politics",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDd4mbEJMqATQURUieNH8exP7cvLb__iGwI_en0MdBmW391i3v-yQpZh-LM9xB8nBGl28c5GJC24D2nrk0jISyYn8GZR-q_U1Vw74BMlKkTWeQSj55frCcAUEHxZ_xSmkZm5Xl3RQYiRG0F5C7jtkOcvidu367XsbRxaqrAhe1BOu5PHbfWlSaUPJmKbEm66sARou51DFCqw08XGMp-rF-YI2OXWdhRyd3y8J2tku9nWeBIoCXODjjMTFe3Qw-Qj1JJZJraqzkLuCd7",
    imageAlt: "A wooden gavel resting on a sound block beside legal texts",
    author: "Meera Iyer",
    publishedAt: "2 Days Ago",
    readingTime: 6,
    content: `In a historic 4-1 verdict, the Supreme Court's constitutional bench struck down Section 124A of the Indian Penal Code, holding that the colonial-era sedition law violates Articles 19(1)(a) and 21 of the Constitution. The majority judgment, authored by the Chief Justice, directed Parliament to enact a fresh, narrowly tailored law within 18 months.`,
  },
  // ── Local Section ──────────────────────────────────────────────────────────
  {
    id: "8",
    slug: "mumbai-metro-expansion-announcement",
    title: "Mumbai Metro Expansion: 4 New Lines to Open by 2027",
    titleHindi: "मुंबई मेट्रो विस्तार: 2027 तक 4 नई लाइनें खुलेंगी",
    excerpt:
      "The Maharashtra government announces an accelerated timeline for metro expansion, covering 62 km of new track across the city.",
    category: "Local",
    categorySlug: "local",
    imageUrl:
      "https://images.unsplash.com/photo-1570458436416-b8fcccfe883f?w=800&auto=format&fit=crop",
    imageAlt: "Mumbai metro train at a modern station",
    author: "Kavita Desai",
    publishedAt: "3 Hours Ago",
    readingTime: 3,
    content: `The Maharashtra Urban Development Department unveiled an ambitious plan Thursday to fast-track four metro corridors, promising to bring an additional 62 kilometres of metro rail to Mumbai by the end of 2027. The announcement came ahead of the state budget session.`,
  },
  // ── Sports Section ─────────────────────────────────────────────────────────
  {
    id: "9",
    slug: "india-cricket-test-series-win",
    title: "India Clinch Test Series 3-1, Shami Named Player of the Series",
    titleHindi: "भारत ने टेस्ट सीरीज 3-1 से जीती, शमी को 'सीरीज का श्रेष्ठ खिलाड़ी' चुना गया",
    excerpt:
      "A dominant bowling performance by Mohammed Shami sealed India's comprehensive series victory on the final day.",
    category: "Sports",
    categorySlug: "sports",
    imageUrl:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop",
    imageAlt: "Cricket player celebrating a wicket",
    author: "Vikram Patel",
    publishedAt: "1 Hour Ago",
    readingTime: 4,
    content: `Mohammed Shami's six-wicket haul on the final day in Ahmedabad sealed India's series victory, capping a dominant home campaign that saw India's bowling attack operate in near-perfect conditions throughout.`,
  },
  // ── Entertainment Section ──────────────────────────────────────────────────
  {
    id: "10",
    slug: "marathi-film-national-award",
    title: "Marathi Film 'Aakash' Wins National Award for Best Regional Language Film",
    titleHindi: "'आकाश' को सर्वश्रेष्ठ क्षेत्रीय भाषा फिल्म का राष्ट्रीय पुरस्कार",
    excerpt:
      "The critically acclaimed Marathi drama beats 47 other regional entries to claim the top prize at the 71st National Film Awards.",
    category: "Entertainment",
    categorySlug: "entertainment",
    imageUrl:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop",
    imageAlt: "Film award ceremony",
    author: "Anjali More",
    publishedAt: "5 Hours Ago",
    readingTime: 3,
    content: `The Marathi drama 'Aakash', directed by Nagraj Manjule, has won the National Award for Best Film in a Regional Language at the 71st National Film Awards, announced in New Delhi on Thursday.`,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const getFeaturedArticle = (): Article =>
  articles.find((a) => a.featured)!;

export const getArticlesByCategory = (slug: string): Article[] =>
  articles.filter((a) => a.categorySlug === slug);

export const getArticleBySlug = (slug: string): Article | undefined =>
  articles.find((a) => a.slug === slug);

export const getLatestArticles = (count = 6): Article[] =>
  articles.filter((a) => !a.featured).slice(0, count);

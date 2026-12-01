/**
 * Central portfolio content file for Poojan Moonat.
 * Edit any section below to update copy, add live project URLs,
 * replace [Add ...] placeholders, or attach new case studies.
 */

export type ProjectCategory = 'Web & Apps' | 'AI Prototypes' | 'Brand & SEO';

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  typeLabel: string;
  yearOrTag: string;
  summary: string;
  problem: string;
  approach: string;
  role: string;
  tools: string[];
  outcome: string;
  thumbnail: string;
  thumbnailAlt: string;
  gallery: ProjectGalleryImage[];
  /** Leave empty string "" until you deploy the project; button renders automatically once populated. */
  liveUrl?: string;
  /** Path to downloadable PDF file in /public if available. */
  pdfUrl?: string;
  pdfLabel?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    shortName: string;
    degree: string;
    college: string;
    baseCity: string;
    rootsCity: string;
    heroStatement: string;
    primaryCta: string;
    secondaryCta: string;
    availabilityLine: string;
  };
  metricsStrip: {
    value: string;
    label: string;
  }[];
  about: {
    heading: string;
    paragraphs: string[];
    facts: {
      label: string;
      value: string;
    }[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  contact: {
    heading: string;
    subheading: string;
    /** Replace placeholder email with your preferred contact email */
    email: string;
    /** Replace placeholder with your full LinkedIn profile URL */
    linkedinUrl: string;
    linkedinDisplay: string;
    /** Optional phone or location note */
    locationNote: string;
    resumePdfUrl?: string;
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Poojan Moonat',
    shortName: 'Poojan',
    degree: 'Bachelor of Digital Strategies (Final Year)',
    college: 'Jai Hind College, Mumbai',
    baseCity: 'Mumbai',
    rootsCity: 'Ratlam',
    heroStatement:
      'I combine digital marketing, business development, and hands-on no-code and AI prototyping to build ideas people can actually use.',
    primaryCta: 'View my work',
    secondaryCta: 'Contact me',
    availabilityLine:
      'Seeking internships and entry-level roles in digital marketing, business development, and digital strategy.',
  },

  metricsStrip: [
    {
      value: '06',
      label: 'Web, AI & brand case studies shipped',
    },
    {
      value: '04',
      label: 'Roles across hospitality, fest, incubator & B2B',
    },
    {
      value: 'Final Year',
      label: 'Bachelor of Digital Strategies · Jai Hind College',
    },
    {
      value: 'Mumbai / Ratlam',
      label: 'Current base and family business roots',
    },
  ],

  about: {
    heading: 'Rooted in commerce, trained in digital strategy.',
    paragraphs: [
      'I am a final-year Bachelor of Digital Strategies (BDS) student at Jai Hind College in Mumbai, with family roots in Ratlam, Madhya Pradesh. Growing up around my family’s textile business taught me early on how buyers think, how relationships sustain margins, and why clear positioning matters before you spend a rupee on promotion—including building and running a Google Ads campaign for our own business.',
      'In Mumbai, I have paired that commercial foundation with practical execution—coordinating villa inventory workflows on Google AppSheet at Ukiyo Stays, leading sponsorships for TALAASH, supporting founders at the Jai Hind Incubator Accelerator Centre, and building web apps, AI prototypes, brand decks, and SEO audits from scratch. I am now looking for internships and entry-level roles where marketing strategy, business development, and digital tools meet.',
    ],
    facts: [
      { label: 'Education', value: 'B.D.S. (Final Year), Jai Hind College' },
      { label: 'Base & Roots', value: 'Based in Mumbai · Roots in Ratlam' },
      {
        label: 'Target Roles',
        value: 'Digital Marketing, Business Development, Digital Strategy',
      },
      {
        label: 'Availability',
        value: '[Add your start month / notice period]',
      },
    ],
  },

  experience: [
    {
      id: 'ukiyo-stays',
      role: 'Content & Inventory Coordinator Intern',
      organization: 'Ukiyo Stays',
      location: 'Mumbai / Remote [Confirm location]',
      period: 'Feb – Apr 2025',
      summary:
        'Managed villa inventory operations and property content coordination using Google AppSheet to keep availability and operational records aligned.',
      highlights: [
        'Maintained and updated villa inventory databases inside Google AppSheet for day-to-day operational visibility.',
        'Coordinated listing content and inventory status updates across properties during the Feb–Apr 2025 internship window.',
        '[Add specific number of villas managed or workflow improvement achieved]',
      ],
    },
    {
      id: 'talaash',
      role: 'Sponsorship & Fundraising Lead',
      organization: 'TALAASH — Jai Hind College Cultural Fest',
      location: 'Mumbai',
      period: '[Add Tenure — e.g., 2024 – 2025]',
      summary:
        'Led sponsor outreach, brand partnership pitching, and fundraising execution for Jai Hind College’s annual cultural festival.',
      highlights: [
        'Owned outbound sponsor prospecting, deck customization, and commercial partnership follow-ups.',
        'Aligned brand deliverables and on-campus activation value for prospective fest partners.',
        '[Add total sponsorship raised or number of partners closed]',
      ],
    },
    {
      id: 'jai-hind-incubator',
      role: 'Marketing Member',
      organization: 'Jai Hind Incubator Accelerator Centre',
      location: 'Mumbai',
      period: '[Add Tenure]',
      summary:
        'Contributed to marketing campaigns, event communication, and community visibility for student-led startups inside the college incubator.',
      highlights: [
        'Supported promotional messaging and digital outreach for incubator programs and founder sessions.',
        'Collaborated with student teams on positioning and audience communication.',
        '[Add specific campaign, event, or reach outcome]',
      ],
    },
    {
      id: 'family-textile',
      role: 'Business Development Associate',
      organization: 'Family Textile Business',
      location: 'Ratlam, Madhya Pradesh',
      period: '[Add Tenure / Periodic & Ongoing]',
      summary:
        'Worked directly on buyer relationships, commercial follow-ups, trade coordination, and digital customer acquisition—including creating a Google Ads campaign—for our family-run textile enterprise in Ratlam.',
      highlights: [
        'Created and launched a Google Ads campaign to drive digital visibility and inquiries for our family textile business.',
        'Assisted with B2B client communication, order coordination, and repeat buyer relationship management.',
        'Built practical instincts in pricing, negotiation, and customer trust in traditional wholesale trade.',
        '[Add Google Ads campaign results—e.g., impressions, clicks, or leads—and specific sales outcomes]',
      ],
    },
  ],

  projects: [
    {
      id: 'knot-and-loom',
      title: 'Knot & Loom — D2C Knitwear Storefront',
      category: 'Web & Apps',
      typeLabel: 'D2C E-Commerce Website',
      yearOrTag: 'Winter Edit · ₹899',
      summary:
        'I designed and built a clean D2C storefront for a winter knitwear line featuring heavyweight 2×2 ribbed merino-acrylic beanies. The hero pairs crisp product photography with upfront pricing and four clear purchase-assurance pillars.',
      problem:
        'First-time online apparel shoppers often hesitate on niche D2C sites when fabric specs, dispatch timelines, and return terms are buried below the fold.',
      approach:
        'I structured a focused split hero around the flagship ₹899 Merino-Acrylic beanie ("Cold mornings, answered."), paired dual actions ("Shop Now" and "Explore the knit"), and placed a four-column trust strip—24-hour dispatch, pan-India free shipping above ₹999, 14-day hassle-free exchanges, and small-batch 4-dart construction—directly in the initial viewport.',
      role: '[Add your exact role — e.g., Designer & Front-end Builder]',
      tools: ['[Add build stack — e.g., React, Tailwind CSS, Figma]'],
      outcome:
        'Demonstrated how transparent material storytelling and upfront delivery thresholds reduce friction on a D2C landing page. [Add traffic, conversion, or feedback metrics if launched]',
      thumbnail: '/assets/aistudio/Screenshot_2026-12-01_232103_50e29db5.png',
      thumbnailAlt: 'Knot & Loom D2C knitwear storefront showing ribbed merino beanie hero and trust strip',
      gallery: [
        {
          src: '/assets/aistudio/Screenshot_2026-12-01_232103_50e29db5.png',
          alt: 'Knot & Loom desktop storefront hero and four-pillar shipping and material bar',
          caption: 'Hero section with ₹899 Winter Edit positioning, Bag state, and 4-pillar trust strip.',
        },
      ],
      liveUrl: 'https://beanie-ten.vercel.app/',
    },
    {
      id: 'huzz-haircare',
      title: 'HUZZ — Luxury Men’s Haircare Brand & Pitch Deck',
      category: 'Brand & SEO',
      typeLabel: 'Brand Strategy & Pitch Deck',
      yearOrTag: 'Summer 26 · 7-Slide PDF',
      summary:
        'I developed the brand strategy and investor-style pitch deck for HUZZ, positioned as India’s first luxury male-focused haircare brand ("the Kérastase for Men, made in India"). The deck frames the $3.5B grooming opportunity and a three-SKU hero lineup.',
      problem:
        'Indian men’s haircare is polarized between cheap, harsh anti-dandruff shampoos and luxury female-oriented brands—leaving male needs around pollution, stress, early hair loss, and styling underserved.',
      approach:
        'I mapped the market gap and 2030 grooming tailwinds ($3.5B market, 85% self-purchase rate), defined a functional-plus-sensory product architecture (biotin, caffeine, keratin paired with oud and sandalwood), outlined three hero SKUs (Shampoo + Conditioner, Styling Clay with Oud, Scalp Serum), and planned a community-first GTM across D2C, salons, gyms, and creators.',
      role: '[Add your exact role — e.g., Brand Strategist / Creator (or team credit)]',
      tools: ['Canva [Confirm design tool used]', 'Market Research & Brand Positioning'],
      outcome:
        'Packaged a cohesive 7-slide commercial narrative connecting consumer insight, formulation positioning, repeat-purchase economics, and channel strategy. [Add pitch or coursework grade/feedback if applicable]',
      thumbnail: '/assets/huzz/slide-1.jpg',
      thumbnailAlt: 'HUZZ luxury men’s haircare pitch deck cover slide — Summer 26 Revolution',
      gallery: [
        {
          src: '/assets/huzz/slide-1.jpg',
          alt: 'HUZZ Slide 1 — Brand cover: Luxury for a World Without Limits',
          caption: 'Slide 1: Cover identity — "HUZZ: It Creates the Buzz" (Summer 26).',
        },
        {
          src: '/assets/huzz/slide-2.jpg',
          alt: 'HUZZ Slide 2 — The Problem in Indian men’s haircare',
          caption: 'Slide 2: The Problem — polarization between cheap mass-market and women’s luxury.',
        },
        {
          src: '/assets/huzz/slide-3.jpg',
          alt: 'HUZZ Slide 3 — The Gap in pollution, stress, and early hair loss solutions',
          caption: 'Slide 3: The Gap — unmet hair needs for Indian men.',
        },
        {
          src: '/assets/huzz/slide-4.jpg',
          alt: 'HUZZ Slide 4 — The Opportunity: $3.5B men’s grooming market by 2030',
          caption: 'Slide 4: The Opportunity — $3.5B grooming market and 85% self-purchase behavior.',
        },
        {
          src: '/assets/huzz/slide-5.jpg',
          alt: 'HUZZ Slide 5 — The Solution: Hero SKUs and performance + luxury ingredients',
          caption: 'Slide 5: The Solution — actives + oud/sandalwood across 3 hero SKUs.',
        },
        {
          src: '/assets/huzz/slide-6.jpg',
          alt: 'HUZZ Slide 6 — Why Huzz Wins: category ownership and repeat purchase',
          caption: 'Slide 6: Competitive edge — category ownership and daily repeat cycle.',
        },
        {
          src: '/assets/huzz/slide-7.jpg',
          alt: 'HUZZ Slide 7 — Vision: D2C, salons, gyms, and creators GTM',
          caption: 'Slide 7: Vision & Go-To-Market — D2C, salons, gyms, and creators.',
        },
      ],
      pdfUrl:
        '/assets/aistudio/Black_and_White_Minimal_Vintage_Simple__Fashion_Old_Money_Instagram_Post_42328bec.pdf',
      pdfLabel: 'Download Pitch Deck (PDF)',
    },
    {
      id: 'natures-basket-seo',
      title: 'Nature’s Basket — SEO Audit & Strategy',
      category: 'Brand & SEO',
      typeLabel: 'SEO Audit & Growth Strategy',
      yearOrTag: 'RP-Sanjiv Goenka Group',
      summary:
        'I prepared an SEO audit and organic search strategy for Nature’s Basket (RP-Sanjiv Goenka Group), focused on strengthening search visibility for a premium gourmet grocery retailer. [Add 1–2 sentences summarizing the key findings from your full audit deck].',
      problem:
        '[Add the specific organic search, technical crawl, or category-ranking problem uncovered during your Nature’s Basket audit]',
      approach:
        '[Add your audit workflow — e.g., site crawl, on-page metadata & schema evaluation, keyword intent mapping, and prioritized technical/content roadmap]',
      role: '[Add your exact role — e.g., SEO Analyst / BDS Strategy Project Lead]',
      tools: ['[Add SEO tools used — e.g., Google Search Console, Screaming Frog, Semrush/Ahrefs, Canva]'],
      outcome:
        '[Add concrete recommendations, presentation outcome, or key learning from auditing an enterprise grocery storefront]',
      thumbnail: '/assets/aistudio/Screenshot_2026-12-01_232006_26b20b4d.png',
      thumbnailAlt: 'Nature’s Basket SEO Audit & Strategy presentation cover slide',
      gallery: [
        {
          src: '/assets/aistudio/Screenshot_2026-12-01_232006_26b20b4d.png',
          alt: 'Nature’s Basket SEO Audit & Strategy cover slide',
          caption: 'Title slide from the Nature’s Basket SEO Audit & Strategy deck. [Upload additional slides or PDF to expand gallery]',
        },
      ],
      liveUrl: 'https://canva.link/pik1i314u7twg82',
    },
    {
      id: 'breakbite',
      title: 'BreakBite — AI Campus Canteen Ordering Prototype',
      category: 'AI Prototypes',
      typeLabel: 'Interactive Product Prototype',
      yearOrTag: 'Student & Counter Modes',
      summary:
        'I built a working campus canteen ordering prototype that lets students place orders from class using either natural-language AI prompts ("2 vada pav and one cold coffee with less sugar, my break is at 11:15") or a prep-time-labeled menu. It includes a canteen counter toggle, token status tracking, and simulated pickup messages.',
      problem:
        'Short college break windows create bottlenecks at canteen counters, leaving students guessing prep times and waiting in queues instead of eating.',
      approach:
        'I designed a two-sided prototype switching between "Student" and "Canteen counter" views. Students can type casual English or Hinglish prompts matched automatically to Snacks (₹20–₹70), Meals (₹40–₹80), and Drinks (₹15–₹50) with kitchen prep times (2–10 mins), enter their class and pickup time, and receive an order token plus live message updates.',
      role: '[Add your exact role — e.g., Product Designer & Prototype Builder]',
      tools: ['AI Natural-Language Parsing', '[Add build tools — e.g., React, Tailwind CSS, Gemini / AI Studio]'],
      outcome:
        'Demonstrated how conversational ordering paired with transparent kitchen prep times removes queue friction; scoped SMS/WhatsApp notifications as the live-deployment upgrade noted in the prototype footer.',
      thumbnail: '/assets/aistudio/Screenshot_2026-10-13_094321_dec0766c.png',
      thumbnailAlt: 'BreakBite AI campus canteen ordering prototype showing natural language prompt box and order summary',
      gallery: [
        {
          src: '/assets/aistudio/Screenshot_2026-10-13_094321_dec0766c.png',
          alt: 'BreakBite natural-language AI order input, student details, and token status panel',
          caption: 'Top view: Natural-language prompt input, Hinglish quick examples, and order token tracker.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-10-13_094332_452e570d.png',
          alt: 'BreakBite canteen menu with Snacks, Meals, Drinks and prep times',
          caption: 'Menu view: Categorized items with INR pricing, prep durations, and SMS/WhatsApp prototype note.',
        },
      ],
      liveUrl: 'https://claude.ai/artifact/FRwnF72P1j9JEsgdvGcSmx',
    },
    {
      id: 'brandbuzz',
      title: 'BrandBuzz — AI Marketing Content Generator',
      category: 'AI Prototypes',
      typeLabel: 'AI Marketing Tool Prototype',
      yearOrTag: 'SMB Content Workflow',
      summary:
        'I built BrandBuzz, an AI content generator prototype designed for small local businesses to produce ready-to-post Instagram captions, ad copy, promotional emails, and campaign ideas from one structured brief. Demonstrated with an Andheri tiffin service case brief ("Masala Box").',
      problem:
        'Small business owners know their pricing and local offers, but lack the time or copywriting structure to turn those details into channel-specific marketing assets.',
      approach:
        'I replaced blank-page prompting with a guided marketing brief—Business name, Product/offer details, Target audience, Communication objective ("Offer / sales"), Tone ("Friendly"), Language, and multi-select deliverable formats—paired with one-click Copy cards and a pre-publish price-verification reminder.',
      role: '[Add your exact role — e.g., Marketing Strategist & Prototype Builder]',
      tools: ['Prompt Engineering & Copy Frameworks', '[Add build tools — e.g., React, Tailwind CSS, Gemini / AI Studio]'],
      outcome:
        'Validated that embedding marketing strategy fields (audience, objective, offer mechanics) inside a form produces far more usable SMB copy than generic AI prompts. [Add user test notes if available]',
      thumbnail: '/assets/aistudio/Screenshot_2026-10-13_094436_8389f9b2.png',
      thumbnailAlt: 'BrandBuzz AI marketing content generator prototype showing Masala Box SMB brief and output area',
      gallery: [
        {
          src: '/assets/aistudio/Screenshot_2026-10-13_094436_8389f9b2.png',
          alt: 'BrandBuzz brief builder loaded with Masala Box tiffin service example',
          caption: 'Guided brief form with preloaded Andheri tiffin service example and multi-format preview.',
        },
        {
          src: '/assets/aistudio/Screenshot_2026-10-13_094444_eb5e4f13.png',
          alt: 'BrandBuzz communication objective, tone, language and selectable content formats',
          caption: 'Objective, tone, language selectors, and 5 deliverable formats.',
        },
      ],
      liveUrl: 'https://claude.ai/artifact/5Af5yRzv8478XBssT2gtWD',
    },
    {
      id: 'washo',
      title: 'WashO — On-Demand Vehicle Care Web App',
      category: 'Web & Apps',
      typeLabel: 'Service Booking Web App',
      yearOrTag: 'Supabase-Ready Prototype',
      summary:
        'I built a dark-mode on-demand vehicle wash and detailing web app featuring transparent pricing from ₹99 (Bike Wash) to ₹2,999 (Ceramic Coating), service duration estimates, promo-code onboarding (WASHO50), and a Supabase-ready backend toggle.',
      problem:
        'Local car and bike wash customers rarely see clear service tiers, duration estimates, or easy rebooking history before visiting a detailing bay.',
      approach:
        'I structured a multi-tab web app (Home, Book, History, Profile) leading with a first-wash acquisition offer ("WASHO50"), four clearly scoped service cards with entry prices and durations (30 min to 3 hrs), a "Your Impact" tracker, and a demo-mode bridge wired for Supabase live data.',
      role: '[Add your exact role — e.g., Product Designer & App Builder]',
      tools: ['Supabase (Live Data Integration)', '[Add frontend tools — e.g., React, Tailwind CSS]'],
      outcome:
        'Created an end-to-end service booking experience balancing acquisition offers (`First Wash Free`) with clear upsell framing from basic washes to high-ticket Ceramic Coating. [Add Supabase live-data notes if connected]',
      thumbnail: '/assets/aistudio/Screenshot_2026-12-01_231547_b878422c.png',
      thumbnailAlt: 'WashO vehicle care web application dashboard showing services from ₹99 and WASHO50 offer',
      gallery: [
        {
          src: '/assets/aistudio/Screenshot_2026-12-01_231547_b878422c.png',
          alt: 'WashO Home dashboard with WASHO50 promo banner and 4 tiered wash services',
          caption: 'WashO dashboard showing promo onboarding, tiered INR pricing, durations, and Supabase demo banner.',
        },
      ],
      liveUrl: 'https://washo-six.vercel.app/home',
    },
  ],

  skills: [
    {
      id: 'marketing',
      title: 'Marketing',
      description: 'Positioning, organic search, and campaign execution.',
      items: [
        'Google Ads',
        'SEO Audits & Strategy',
        'Brand Positioning',
        'Campaign Copywriting',
        'D2C Storefront Messaging',
        'Social Media Content Strategy',
        'Customer Acquisition Offers',
        'Market & Competitor Research',
      ],
    },
    {
      id: 'business-development',
      title: 'Business Development',
      description: 'Partnerships, revenue conversations, and commercial execution.',
      items: [
        'Sponsorship & Fundraising',
        'Partner Outreach & Pitching',
        'B2B Client Relations',
        'Commercial Negotiation',
        'Go-To-Market Planning',
        'Account Follow-Up & Retention',
      ],
    },
    {
      id: 'digital-nocode',
      title: 'Digital & No-Code Tools',
      description: 'Turning strategy into working workflows and prototypes.',
      items: [
        'Google AppSheet',
        'AI Prototyping & Prompt Design',
        'Supabase',
        'Canva',
        'React & Tailwind CSS [Confirm]',
        'Google Search Console [Confirm]',
        'Google Workspace / Sheets',
      ],
    },
  ],

  contact: {
    heading: 'Let’s work together.',
    subheading:
      'I am actively looking for internships and entry-level roles in digital marketing, business development, and digital strategy. Drop a note below or reach out directly.',
    email: '[Add your email — e.g., poojan@example.com]',
    linkedinUrl: '',
    linkedinDisplay: '[Add your LinkedIn URL — e.g., linkedin.com/in/poojan-moonat]',
    locationNote: 'Mumbai, India · Open to Mumbai & hybrid/remote roles',
  },
};

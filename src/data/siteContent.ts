export type ServiceSlug =
  | "digital-marketing"
  | "seo"
  | "website-development"
  | "app-development"
  | "software-development";

export interface ServiceItem {
  id: ServiceSlug;
  shortTitle: string;
  title: string;
  selectValue: string;
  iconName: "megaphone" | "search" | "code" | "smartphone" | "cog";
  shortDescription: string;
  description: string;
  features: string[];
  visualType: "marketing" | "seo" | "website" | "app" | "software";
  metricsLabel: string;
}

export const COMPANY_INFO = {
  name: "WORLD BUILDING",
  tagline: "BUILDING THE DIGITAL FUTURE.",
  category: "DIGITAL TECHNOLOGY COMPANY",
  phoneDisplay: "+91 7901394765",
  phoneRaw: "917901394765",
  whatsappDefaultMessage:
    "Hello WORLD BUILDING, I am interested in your digital services. Please share more details.",
  whatsappUrl:
    "https://wa.me/917901394765?text=Hello%20WORLD%20BUILDING%2C%20I%20am%20interested%20in%20your%20digital%20services.%20Please%20share%20more%20details.",
  address: {
    building: "8/535",
    street: "Revenue Ward No. 6",
    locality: "Pandaripuram",
    city: "Ongole",
    district: "Prakasam",
    state: "Andhra Pradesh",
    pinCode: "523001",
    country: "India",
    fullFormatted:
      "8/535, Revenue Ward No. 6, Pandaripuram, Ongole, Prakasam, Andhra Pradesh 523001, India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=8%2F535%2C+Revenue+Ward+No+6%2C+Pandaripuram%2C+Ongole%2C+Prakasam%2C+Andhra+Pradesh+523001%2C+India",
    // Geographic city-level reference coordinates for Ongole, Prakasam, Andhra Pradesh, India
    cityLat: 15.5057,
    cityLng: 80.0499,
  },
} as const;

export const NAV_LINKS = [
  { label: "HOME", href: "#home", id: "home" },
  { label: "ABOUT", href: "#about", id: "about" },
  { label: "SERVICES", href: "#services", id: "services" },
  { label: "OUR WORK", href: "#our-work", id: "our-work" },
  { label: "OUR OFFICE", href: "#our-office", id: "our-office" },
  { label: "OUR TEAM", href: "#our-team", id: "our-team" },
  { label: "CONTACT", href: "#contact", id: "contact" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "digital-marketing",
    shortTitle: "DIGITAL MARKETING",
    title: "DIGITAL MARKETING",
    selectValue: "Digital Marketing",
    iconName: "megaphone",
    shortDescription:
      "Targeted campaigns, Meta ads, lead generation, and measurable brand promotion.",
    description:
      "We help businesses reach their target audiences through effective digital marketing strategies and online advertising.",
    features: [
      "Social Media Marketing",
      "Facebook Advertising",
      "Instagram Advertising",
      "Lead Generation",
      "Campaign Management",
      "Brand Promotion",
    ],
    visualType: "marketing",
    metricsLabel: "3D Advertising Analytics Dashboard",
  },
  {
    id: "seo",
    shortTitle: "SEO",
    title: "SEO",
    selectValue: "SEO",
    iconName: "search",
    shortDescription:
      "Technical SEO, keyword intelligence, and search architecture for organic discovery.",
    description:
      "Improve online visibility and help customers discover your business through search engines.",
    features: [
      "Search Engine Optimization",
      "Keyword Research",
      "On-Page SEO",
      "Technical SEO",
      "Website Optimization",
      "SEO Strategy",
    ],
    visualType: "seo",
    metricsLabel: "3D Search Ranking Dashboard",
  },
  {
    id: "website-development",
    shortTitle: "WEBSITE DEVELOPMENT",
    title: "WEBSITE DEVELOPMENT",
    selectValue: "Website Development",
    iconName: "code",
    shortDescription:
      "Responsive corporate platforms, high-converting landing pages, and e-commerce.",
    description:
      "We create modern, responsive and professional websites.",
    features: [
      "Business Websites",
      "Corporate Websites",
      "Landing Pages",
      "E-commerce Websites",
      "Website Redesign",
      "Responsive Development",
    ],
    visualType: "website",
    metricsLabel: "3D Laptop Interface Preview",
  },
  {
    id: "app-development",
    shortTitle: "APP DEVELOPMENT",
    title: "APP DEVELOPMENT",
    selectValue: "App Development",
    iconName: "smartphone",
    shortDescription:
      "Android & iOS mobile apps engineered with refined UI/UX and reliable integrations.",
    description:
      "We build modern mobile application experiences based on business requirements.",
    features: [
      "Android App Development",
      "iOS App Development",
      "UI/UX Design",
      "Application Integration",
      "App Maintenance",
    ],
    visualType: "app",
    metricsLabel: "3D Smartphone Interface",
  },
  {
    id: "software-development",
    shortTitle: "SOFTWARE DEVELOPMENT",
    title: "SOFTWARE DEVELOPMENT",
    selectValue: "Software Development",
    iconName: "cog",
    shortDescription:
      "Custom business software, CRM platforms, admin dashboards, and workflow automation.",
    description:
      "We develop custom software solutions to improve business operations and productivity.",
    features: [
      "Custom Software",
      "Business Management Systems",
      "Admin Dashboards",
      "CRM Solutions",
      "Automation Solutions",
      "Software Integration",
    ],
    visualType: "software",
    metricsLabel: "Futuristic 3D Software Dashboard",
  },
];

export const ABOUT_PILLARS = [
  {
    title: "INNOVATION",
    subtitle: "Forward-looking architectures & interactive 3D digital experiences.",
    code: "01",
  },
  {
    title: "CREATIVITY",
    subtitle: "Distinctive dark-mode brand systems engineered to stand out.",
    code: "02",
  },
  {
    title: "TECHNOLOGY",
    subtitle: "Modern Next.js, cloud APIs, mobile platforms, and automation.",
    code: "03",
  },
  {
    title: "DIGITAL GROWTH",
    subtitle: "Performance marketing and SEO aligned with measurable business goals.",
    code: "04",
  },
] as const;

export type PortfolioCategory =
  | "All"
  | "Websites"
  | "Digital Marketing"
  | "SEO"
  | "Applications"
  | "Software";

export interface DemoProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  summary: string;
  stack: string[];
  accentTag: string;
}

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "demo-corp-web",
    title: "Enterprise Dark-Glass Corporate Portal",
    category: "Websites",
    summary:
      "Concept corporate architecture featuring interactive 3D product showcases, responsive grids, and structured lead funnels.",
    stack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
    accentTag: "DEMO PROJECT • WEBSITE CONCEPT",
  },
  {
    id: "demo-ecommerce-ui",
    title: "High-Speed Omnichannel Storefront Concept",
    category: "Websites",
    summary:
      "Demonstration storefront layout engineered for mobile checkout ergonomics, rapid catalog filtering, and clean conversion flows.",
    stack: ["React", "App Router", "Responsive UI"],
    accentTag: "DEMO PROJECT • E-COMMERCE CONCEPT",
  },
  {
    id: "demo-ad-funnel",
    title: "Multi-Channel Meta & Lead Funnel Architecture",
    category: "Digital Marketing",
    summary:
      "Sample campaign blueprint demonstrating audience segmentation, creative A/B testing matrices, and landing page alignment.",
    stack: ["Meta Ads", "Instagram Reels", "Lead Routing"],
    accentTag: "DEMO PROJECT • CAMPAIGN CONCEPT",
  },
  {
    id: "demo-seo-audit",
    title: "Technical SEO & Structured Schema Blueprint",
    category: "SEO",
    summary:
      "Demonstration search optimization framework covering Core Web Vitals, semantic HTML, internal linking, and local discovery.",
    stack: ["Technical SEO", "JSON-LD", "Page Speed"],
    accentTag: "DEMO PROJECT • SEO CONCEPT",
  },
  {
    id: "demo-mobile-app",
    title: "Cross-Platform Service Booking Mobile App",
    category: "Applications",
    summary:
      "Concept iOS and Android interface featuring real-time slot scheduling, push notifications, and dark-glass navigation.",
    stack: ["Android", "iOS", "UI/UX Systems"],
    accentTag: "DEMO PROJECT • MOBILE CONCEPT",
  },
  {
    id: "demo-crm-erp",
    title: "Modular Operations CRM & Admin Control Center",
    category: "Software",
    summary:
      "Demonstration internal software dashboard for lead pipelines, role-based access, task automation, and reporting exports.",
    stack: ["Custom Software", "CRM", "REST APIs"],
    accentTag: "DEMO PROJECT • SOFTWARE CONCEPT",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "BUSINESS-FOCUSED SOLUTIONS",
    description:
      "Every campaign, website, and software module is designed around real operational workflows and commercial outcomes.",
  },
  {
    number: "02",
    title: "MODERN TECHNOLOGY",
    description:
      "Built on production-ready web, mobile, and cloud architectures that stay fast, secure, and maintainable.",
  },
  {
    number: "03",
    title: "CREATIVE APPROACH",
    description:
      "Distinctive visual craft, dark-glass UI systems, and memorable brand storytelling that never look like generic templates.",
  },
  {
    number: "04",
    title: "PROFESSIONAL EXECUTION",
    description:
      "Structured engineering milestones, clean codebases, responsive layouts, and transparent delivery communication.",
  },
  {
    number: "05",
    title: "RESPONSIVE SUPPORT",
    description:
      "Direct access to our Ongole team via phone, WhatsApp, and structured post-launch maintenance.",
  },
  {
    number: "06",
    title: "CUSTOM DEVELOPMENT",
    description:
      "Tailored software, CRM systems, and integrations crafted to fit your business instead of forcing rigid off-the-shelf tools.",
  },
] as const;

export const WORK_PROCESS_STEPS = [
  {
    step: "STEP 01",
    title: "DISCOVERY",
    description:
      "Understanding your business goals, target market, technical requirements, and digital growth opportunities.",
  },
  {
    step: "STEP 02",
    title: "STRATEGY",
    description:
      "Mapping the architecture, channel mix, SEO structure, and delivery roadmap before execution begins.",
  },
  {
    step: "STEP 03",
    title: "DESIGN",
    description:
      "Crafting responsive UI/UX systems, dark-glass prototypes, and brand visuals aligned with your identity.",
  },
  {
    step: "STEP 04",
    title: "DEVELOPMENT",
    description:
      "Engineering fast websites, mobile apps, custom software, and live marketing assets with strict quality checks.",
  },
  {
    step: "STEP 05",
    title: "DELIVERY",
    description:
      "Production deployment, analytics verification, team handover, and ongoing optimization support.",
  },
] as const;

export const OFFICE_CONCEPT_ZONES = [
  {
    id: "exterior",
    label: "EXTERIOR",
    title: "Obsidian Glass Headquarters",
    image: "/images/office-exterior.jpg",
    caption:
      "3D architectural concept showing black glass curtain walls, #FF2020 neon structural outlines, illuminated WORLD BUILDING signage, and landscaped entry plaza.",
    highlights: ["Black Glass Facade", "Neon Red Outlines", "Illuminated Signage"],
  },
  {
    id: "reception",
    label: "RECEPTION & MEETING SUITES",
    title: "Executive Glass Lobby & Suites",
    image: "/images/office-reception.jpg",
    caption:
      "3D interior visualization featuring a curved frosted-glass reception desk, red neon underglow, reflective dark stone floor, fictional reception staff, and glass-walled meeting rooms.",
    highlights: ["Reception Desk", "Fictional Staff", "Glass Meeting Rooms"],
  },
  {
    id: "workstations",
    label: "WORKSTATIONS & TECH DISPLAYS",
    title: "Engineering & Marketing Floor",
    image: "/images/office-workstations.jpg",
    caption:
      "3D workspace concept depicting dual-monitor developer and marketing stations, digital analytics displays, warm task lighting, and fictional team members at work.",
    highlights: ["Modern Workstations", "Digital Screens", "Fictional Employees"],
  },
] as const;

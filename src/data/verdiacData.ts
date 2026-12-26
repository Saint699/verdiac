export interface NavLink {
  label: string;
  href: string;
}

export interface HeroStat {
  value: number;
  suffix: string;
  decimals?: number;
  boldLabel: string;
  mutedLabel: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  objectPosition: string;
  capacity: string;
  efficiency: string;
  highlights: string[];
}

export interface ImpactSlide {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  objectPosition: string;
  metric: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  year: string;
  tags: string[];
  summary: string;
  wideImage: string;
  wideAlt: string;
  widePosition: string;
  squareImage: string;
  squareAlt: string;
  squarePosition: string;
  capacity: string;
  homesPowered: string;
  co2Saved: string;
  caseStudy: string[];
}

export interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  objectPosition: string;
  category: string;
  readTime: string;
  date: string;
  body: string[];
}

export const NAV_LINKS: NavLink[] = [
  { label: "Who We Are", href: "#top" },
  { label: "Clean Solutions", href: "#solutions" },
  { label: "Impact", href: "#impact" },
  { label: "Project", href: "#projects" },
  { label: "Resources", href: "#resources" },
];

export const HERO_STATS: HeroStat[] = [
  {
    value: 45,
    suffix: "+",
    boldLabel: "Project",
    mutedLabel: "in 12 countries",
  },
  {
    value: 99.8,
    suffix: "%",
    decimals: 1,
    boldLabel: "Uptime",
    mutedLabel: "with renewable energy systems",
  },
  {
    value: 1,
    suffix: "M+",
    boldLabel: "Tons CO₂ offset",
    mutedLabel: "since 2018",
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "wind",
    title: "Driven by the Wind",
    subtitle: "Transform wind into powerful electricity.",
    description:
      "Our wind turbines are engineered to perform across diverse terrains, from coastal areas to open plains, supporting both grid and off-grid systems.",
    image: "/images/solution-wind.webp",
    alt: "Wind turbine standing tall over green rolling plains",
    objectPosition: "29% 99%",
    capacity: "2.5 – 15 MW per turbine",
    efficiency: "98.4% operational availability",
    highlights: [
      "Low-turbulence aerodynamic blade geometry built for year-round output",
      "Modular foundations adapted for coastal ridges, plateaus, and plains",
      "Integrated predictive telemetry for remote diagnostics and safety",
    ],
  },
  {
    id: "water",
    title: "Power from Water",
    subtitle: "Reliable baseload energy shaped by natural flow.",
    description:
      "Low-impact hydroelectric turbines harness steady river currents to deliver dependable 24/7 clean power while safeguarding aquatic ecosystems.",
    image: "/images/solution-water.webp",
    alt: "Concrete hydroelectric dam curving above calm deep water",
    objectPosition: "50% 64%",
    capacity: "5 – 120 MW basin output",
    efficiency: "91% hydraulic conversion",
    highlights: [
      "Fish-friendly axial turbines engineered to preserve river migration routes",
      "Automated spillway management for flood resilience and steady dispatch",
      "Long-life civil infrastructure designed for 60+ years of clean service",
    ],
  },
  {
    id: "solar",
    title: "Harness the Sun",
    subtitle: "High-yield photovoltaic arrays built for every roof and field.",
    description:
      "From utility-scale agrivoltaic fields to industrial rooftops, our solar systems maximize sunlight capture while lowering long-term operating costs.",
    image: "/images/solution-solar.webp",
    alt: "Engineers inspecting rows of rooftop solar panels",
    objectPosition: "50% 75%",
    capacity: "100 kW – 250 MW scalable",
    efficiency: "23.2% bifacial module yield",
    highlights: [
      "Dual-purpose agrivoltaic mounting that keeps farmland productive underneath",
      "Intelligent single-axis tracking that follows the sun for +18% daily yield",
      "Battery-ready inverters enabling seamless peak shaving and microgrids",
    ],
  },
];

export const IMPACT_SLIDES: ImpactSlide[] = [
  {
    id: "independence",
    title: "Energy Independence",
    description:
      "Renewables let regions generate their own power, easing fossil fuel reliance and boosting energy security.",
    image: "/images/impact-mountains.webp",
    alt: "Row of white wind turbines along a lush mountain ridge",
    objectPosition: "2% 55%",
    metric: "68% less import exposure",
  },
  {
    id: "carbon",
    title: "Carbon Reduction",
    description:
      "Every clean kilowatt-hour displaces legacy emissions, accelerating measurable progress toward regional net-zero targets.",
    image: "/images/cta-hills.webp",
    alt: "Sunlit green valleys and terraced hills under soft mist",
    objectPosition: "50% 35%",
    metric: "1M+ tons CO₂ avoided",
  },
  {
    id: "economy",
    title: "Resilient Economies",
    description:
      "Local clean-energy infrastructure creates skilled technical jobs and keeps predictable energy pricing inside the community.",
    image: "/images/project-solar-wide.webp",
    alt: "Solar energy farm stretching across a fertile mountain valley",
    objectPosition: "50% 28%",
    metric: "12,000+ homes powered",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "solar-bloom-fields",
    title: "Solar Bloom Fields",
    location: "Spain",
    year: "2025",
    tags: ["Solar Energy", "Agritech"],
    summary:
      "A vast photovoltaic farm integrated with local agriculture, powering over 12,000 homes and reducing carbon emissions across the Andalusian region. It showcases how solar tech can coexist with farming to create dual-purpose land use.",
    wideImage: "/images/project-solar-wide.webp",
    wideAlt: "Expansive photovoltaic farm beneath distant mountains",
    widePosition: "50% 18%",
    squareImage: "/images/project-solar-square.webp",
    squareAlt: "Aerial view of symmetrical solar panel rows flanking a service road",
    squarePosition: "60% 51%",
    capacity: "84 MWp",
    homesPowered: "12,400",
    co2Saved: "62,000 tons / yr",
    caseStudy: [
      "Developed alongside regional olive and herb cooperatives, Solar Bloom Fields elevates bifacial tracking arrays to preserve soil moisture and shade heat-sensitive crops during peak Andalusian summers.",
      "The integrated micro-substation balances daytime solar generation with smart battery dispatch, delivering stable clean power to surrounding municipalities while lifting farmer land yields by 14%.",
    ],
  },
  {
    id: "windspire-highlands",
    title: "Windspire Highlands",
    location: "United Kingdom",
    year: "2024",
    tags: ["Wind Energy", "Community Grid"],
    summary:
      "A ridge-line wind installation linking rural Highland towns to resilient, community-owned renewable power through automated load balancing and grid storage.",
    wideImage: "/images/impact-mountains.webp",
    wideAlt: "Wind turbines lining green highland hills",
    widePosition: "50% 45%",
    squareImage: "/images/solution-wind.webp",
    squareAlt: "Single wind turbine rising above green pasture",
    squarePosition: "29% 70%",
    capacity: "68 MW",
    homesPowered: "18,900",
    co2Saved: "89,500 tons / yr",
    caseStudy: [
      "Sited along natural wind corridors with minimal terrain excavation, Windspire Highlands pairs 17 low-noise turbines with a 40 MWh grid-forming battery reserve.",
      "Community ownership agreements channel a portion of annual generation revenue directly into local housing retrofits and winter energy rebates.",
    ],
  },
  {
    id: "aquaforce-dam",
    title: "AquaForce Dam",
    location: "Canada",
    year: "2023",
    tags: ["Hydro Energy", "River Conservation"],
    summary:
      "A modernized hydroelectric facility engineered with low-impact turbine runners that deliver steady baseload electricity while protecting native river ecosystems.",
    wideImage: "/images/solution-water.webp",
    wideAlt: "Curving concrete dam spanning a deep river valley",
    widePosition: "50% 45%",
    squareImage: "/images/cta-hills.webp",
    squareAlt: "Forested hills flanking a calm watershed",
    squarePosition: "45% 40%",
    capacity: "110 MW",
    homesPowered: "34,200",
    co2Saved: "145,000 tons / yr",
    caseStudy: [
      "By retrofitting existing spillways with variable-speed axial turbines, AquaForce Dam increased clean energy output by 22% with zero new reservoir flooding.",
      "Continuous acoustic monitoring tracks seasonal fish passage and maintains optimal dissolved oxygen levels downstream year-round.",
    ],
  },
  {
    id: "geonova-heat-grid",
    title: "Geonova Heat Grid",
    location: "Iceland",
    year: "2022",
    tags: ["Geothermal Energy", "Low-Carbon Heating"],
    summary:
      "A closed-loop geothermal district network delivering reliable zero-combustion heating and balanced clean power to commercial hubs and residential neighborhoods.",
    wideImage: "/images/cta-hills.webp",
    wideAlt: "Mist rising across lush green valleys",
    widePosition: "50% 25%",
    squareImage: "/images/article-rooftop.webp",
    squareAlt: "Clean modern home equipped with renewable energy hardware",
    squarePosition: "56% 23%",
    capacity: "52 MWt",
    homesPowered: "9,800",
    co2Saved: "41,000 tons / yr",
    caseStudy: [
      "Geonova taps deep thermal gradients through closed-loop heat exchangers, eliminating surface plume emissions while stabilizing indoor comfort through sub-zero winters.",
      "Digital flow valves dynamically adjust district delivery across schools, hospitals, and apartment blocks based on real-time weather forecasts.",
    ],
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: "solar-setup-home",
    title: "Solar Setup for Every Home",
    excerpt:
      "Explore beginner-friendly solar systems and how you can start producing clean energy from your rooftop.",
    image: "/images/article-rooftop.webp",
    alt: "Modern residential rooftop with sleek black solar panel array",
    objectPosition: "56% 23%",
    category: "Home Energy",
    readTime: "5 min read",
    date: "March 18, 2025",
    body: [
      "Transitioning a single-family home to solar has never been more accessible. Modern high-efficiency panels produce strong output even on partly cloudy days and sit flush against shingled or standing-seam roofs.",
      "Start with a 12-month review of your electricity bill to size your array accurately. Pair rooftop panels with a smart inverter and optional home battery so daytime generation powers evening appliances when grid rates peak.",
      "Across most regions, streamlined permitting and local clean-energy incentives bring typical residential payback periods down to five to eight years—followed by decades of quiet, predictable electricity.",
    ],
  },
  {
    id: "greener-habits",
    title: "Greener Habits That Stick",
    excerpt:
      "Practical daily shifts—from smart scheduling to passive cooling—that lower household energy waste effortlessly.",
    image: "/images/cta-hills.webp",
    alt: "Green rolling landscape symbolizing sustainable daily living",
    objectPosition: "50% 32%",
    category: "Sustainability",
    readTime: "4 min read",
    date: "February 26, 2025",
    body: [
      "Sustainable living rarely fails because of lack of intent; it fails because high-friction habits are hard to repeat. Automating high-load tasks like EV charging and heat-pump pre-conditioning delivers the largest savings automatically.",
      "Pairing weather-aware smart thermostats with simple draft sealing routinely cuts annual heating and cooling demand by 15 to 25 percent without sacrificing comfort.",
    ],
  },
  {
    id: "wind-urban-settings",
    title: "Wind Energy in Urban Settings",
    excerpt:
      "How compact vertical-axis turbines and smart building aerodynamics are unlocking clean airflow inside cities.",
    image: "/images/impact-mountains.webp",
    alt: "Wind turbines positioned along an open ridge",
    objectPosition: "20% 45%",
    category: "Innovation",
    readTime: "6 min read",
    date: "February 09, 2025",
    body: [
      "Tall buildings redirect and accelerate wind currents along predictable rooftop corridors. Next-generation vertical-axis turbines capture turbulent multidirectional flow quietly and safely, complementing dense solar canopies.",
      "When deployed in hybrid rooftop microgrids, urban wind picks up during cloudy winter afternoons—exactly when solar production tapers off.",
    ],
  },
  {
    id: "energy-literacy",
    title: "Why Energy Literacy Matters",
    excerpt:
      "Understanding where your power comes from empowers communities to make smarter infrastructure choices together.",
    image: "/images/project-solar-square.webp",
    alt: "Aerial grid of solar infrastructure representing energy systems",
    objectPosition: "60% 51%",
    category: "Community",
    readTime: "5 min read",
    date: "January 22, 2025",
    body: [
      "When residents understand peak demand, storage capacity, and grid emissions intensity, clean energy stops feeling like an abstract policy goal and becomes a shared neighborhood asset.",
      "Verdiac partners with local schools and civic groups to publish transparent project dashboards and hands-on workshops that turn curiosity into lasting stewardship.",
    ],
  },
];

export const FOOTER_NAV = [
  { label: "Home", href: "#top" },
  { label: "Who We Are", href: "#top" },
  { label: "Clean Solutions", href: "#solutions" },
  { label: "Impact", href: "#impact" },
  { label: "Project", href: "#projects" },
];

export const FOOTER_RESOURCES = [
  { label: "FAQs", href: "#resources" },
  { label: "Sustainability Guide", href: "#resources" },
  { label: "Reports & Case Studies", href: "#projects" },
  { label: "Press & Media", href: "#resources" },
];

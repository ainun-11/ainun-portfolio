import quote from "./quote.json";
/** Edit this file to update the site. Empty optional links are never rendered. */
export type Link = { label: string; href: string };
export type Project = {
  slug: string;
  title: string;
  category: "Manuscripts" | "Design" | "Development";
  description: string;
  role?: string;
  contribution?: string;
  status?: string;
  official?: string;
  tools: string[];
  process?: string;
  overview?: string;
  outcomes?: string;
  screenshots?: { src: string; alt: string; caption?: string }[];
  cover?: string;
  coverAlt?: string;
  github?: string;
  live?: string;
  caseStudy?: string;
  featured: boolean;
  motif: "care" | "studio" | "journal" | "draw" | "travel";
};
export type Book = {
  slot: "Previous read" | "Currently reading" | "Next read";
  title?: string;
  author?: string;
  note?: string;
  cover?: string;
};
export type Verse = {
  text: string;
  author: string;
  source: string;
  sourceUrl?: string;
};
export type Game = {
  label: string;
  title?: string;
  artwork?: string;
  note?: string;
};

export const personal = {
  name: "Atika Hossain Ainun",
  shortName: "Ainun 11",
  identity: "Researcher · Designer · Developer",
  introduction:
    "I work across research, design, and development, with an interest in human–technology interactions. I hold a BSc in Computer Science from BRAC University.",
  position: "Head of Design",
  organization: "Glosper Studio",
  organizationUrl: "https://glosperstudio.com/",
  // Set siteUrl to your final https:// domain for canonical URLs and social sharing.
  siteUrl: "",
  profiles: {
    github: "https://github.com/ainun-11",
    linkedin: "https://www.linkedin.com/in/atika-h-ainun/",
    orcid: "https://orcid.org/0009-0002-2614-6377",
    scholar: "",
    email: "atikaainun11@gmail.com",
    cv: "",
  },
  // Copy original, unmodified artwork into public/images and set these paths.
  assets: {
    bubbleMascot: "/images/ainun-bubble.png",
    emptyBubble: "/images/empty-bubble.png",
    fishMascot: "/images/ainun-fish.png",
  },
  curiosity: "",
};

export const interests = [
  "Human–Computer Interaction",
  "Human-Centered AI",
  "Human-Centered Privacy and Security",
  "Social Computing",
  "Trauma-Informed Computing",
  "HCI4D",
];

export const experience: {
  role: string;
  organization: string;
  period: string;
  description?: string;
  url?: string;
}[] = [
  { role: "Head of Design", organization: "Glosper Studio", period: "Present", url: "https://glosperstudio.com/" },
];

// Technologies already present in the supplied project descriptions.
// Add other tools or methods only when they accurately represent your work.
export const skills: { title: string; items: string[] }[] = [
  {
    title: "Programming languages",
    items: ["TypeScript", "JavaScript", "Python", "PHP", "Dart"],
  },
  {
    title: "Frontend & cross-platform",
    items: ["React", "Next.js", "Flutter", "Tailwind CSS", "SCSS", "Bulma"],
  },
  {
    title: "Backend & databases",
    items: ["Node.js", "NestJS", "Express.js", "Prisma", "PostgreSQL", "MySQL"],
  },
  { title: "Real-time systems", items: ["Socket.IO"] },
  {
    title: "AI & machine learning",
    items: [
      "TensorFlow",
      "PyTorch",
      "scikit-learn",
      "OpenCV",
      "Hugging Face",
      "LangChain",
      "Jupyter",
    ],
  },
  {
    title: "Design & prototyping",
    items: ["Figma", "UI/UX Design", "Interaction Design", "Prototyping"],
  },
];
export const cats = [
  { name: "Leona", image: "/images/cats/leona.png", description: "" },
  { name: "Mishti", image: "/images/cats/mishti.png", description: "" },
  { name: "Serene", image: "/images/cats/serene.png", description: "" },
];

export const projects: Project[] = [
  {
    slug: "safety-support",
    title: "Safety & Support",
    category: "Manuscripts",
    description: "Research on human-centered safety and support technologies for survivors of intimate partner violence.",
    status: "Under review",
    tools: [],
    featured: true,
    motif: "care",
  },
  {
    slug: "kovira",
    title: "Kovira",
    category: "Design",
    description: "An offline-first personal ledger designed around everyday financial practices, including cash, mobile wallets, bank accounts and informal debts.",
    role: "Product Design",
    contribution: "Product and interface design.",
    github: "https://github.com/ainun-11/Kovira",
    official: "https://github.com/Glospers/Kovira",
    live: "https://play.google.com/store/apps/details?id=com.glosper.kovira&pcampaignid=web_share",
    tools: [],
    featured: true,
    motif: "studio",
  },
  {
    slug: "yummunity",
    title: "Yummunity",
    category: "Development",
    description: "A full-stack blog platform.",
    tools: ["Next.js", "NestJS", "Prisma"],
    github: "https://github.com/ainun-11/Yummunity-blog",
    featured: true,
    motif: "journal",
  },
  {
    slug: "scribbler",
    title: "Scribbler",
    category: "Development",
    description: "A real-time collaborative drawing application.",
    tools: ["Socket.IO", "Express"],
    github: "https://github.com/ainun-11/scribbler-realtime",
    featured: true,
    motif: "draw",
  },
  {
    slug: "travelstay",
    title: "TravelStay Bangladesh",
    category: "Development",
    description: "A travel and stay interface built with Flutter.",
    tools: ["Flutter"],
    github: "https://github.com/ainun-11/travelstay-bangladesh",
    featured: false,
    motif: "travel",
  },
];

export const bookshelf: [Book, Book, Book] = [
  {
    slot: "Previous read",
    title: "The Art of Allowing",
    author: "Esther Hicks and Jerry Hicks",
  },
  {
    slot: "Currently reading",
    title: "The Bone Season",
    author: "Samantha Shannon",
  },
  { slot: "Next read", title: "Nocticadia", author: "Keri Lake" },
];

export const favoriteBooks = [
  { title: "Oranges Are Not the Only Fruit", author: "Jeanette Winterson" },
  { title: "Flowers for Algernon", author: "Daniel Keyes" },
  { title: "Satkahon", author: "Samaresh Majumdar" },
  { title: "Alchemised", author: "SenLinYu" },
];

// Manually selected: changes only when the owner edits quote.json.
export const currentVerse: Verse = quote;
export const games: Game[] = [
  { label: "Currently playing", title: "Undertale" },
  { label: "Playing next", title: "Deltarune" },
  { label: "Favorite game", title: "Fields of Mistria" },
];


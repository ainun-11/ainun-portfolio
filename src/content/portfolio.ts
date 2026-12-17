import quote from "./quote.json";
/** Edit this file to update the site. Empty optional links are never rendered. */
export type Link = { label: string; href: string };
export type Project = {
  slug: string;
  title: string;
  category: "Design" | "Development";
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
  motto: "an unfinished conversation with the world.",
  introduction:
    "I am interested in how people experience and navigate technology, particularly when privacy, safety, and autonomy cannot be taken for granted.",
  background: "I hold a BSc in Computer Science from BRAC University and currently serve as Head of Design at Glosper Studio.",
  position: "Head of Design",
  organization: "Glosper Studio",
  organizationUrl: "https://glosperstudio.com/",
  // Set siteUrl to your final https:// domain for canonical URLs and social sharing.
  siteUrl: "https://atikaainun.vercel.app",
  profiles: {
    github: "https://github.com/ainun-11",
    linkedin: "https://www.linkedin.com/in/atika-h-ainun/",
    orcid: "https://orcid.org/0009-0002-2614-6377",
    scholar: "",
    email: "atikaainun11@gmail.com",
    cv: "/Atika_Hossain_Ainun_CV.pdf",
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
  "Usable privacy and security",
  "Human-Centered AI",
  "Social Computing",
  "Cross-cultural HCI / HCI4D",
  "Affective computing",
  "Accessibility",
  "Digital health",
];

export const research = {
  area: "Human-Centered Privacy and Safety Under Constrained Autonomy",
  question: "How can interactive technologies preserve human agency, privacy, and safety when individuals lack the autonomy to use technology freely?",
  introduction: "My research interests lie at the intersection of human-computer interaction and human-centered privacy and security. I am particularly interested in circumstances where conventional assumptions about technology use break down, including interpersonal surveillance, unequal power relationships, constrained consent, and restricted access to support.",
  areas: [
    { title: "Understanding situated risks", description: "Investigating how interpersonal relationships, surveillance, social structures, and unequal power relationships influence people's privacy, safety, and help-seeking needs." },
    { title: "Designing protective technologies", description: "Exploring discreet interaction design, plausible deniability, trauma-informed computing, and privacy-preserving technologies that accommodate constrained digital autonomy." },
    { title: "Exploring responsible AI", description: "Interested in how intelligent systems might support decision-making and information access without undermining human agency, consent, or privacy.", emerging: true },
  ],
  directions: "My foundational research context is intimate partner violence. I am interested in extending this work toward adolescent privacy and safety and, potentially, older adults’ experiences with technology. These are prospective directions, rather than completed studies.",
};

export const researchExperiences: {
  title: string;
  period: string;
  context?: string;
  description: string;
  status?: string;
  thesisTitle?: string;
  focus?: string;
}[] = [
  {
    title: "Independent Research: Safety and Survivor Agency",
    period: "2025–Present",
    description: "Examining how interpersonal surveillance and sociotechnical constraints shape safety, agency, and help-seeking. My work involves inductive coding, thematic analysis, and the exploration of plausible deniability and discreet interaction design.",
    status: "Ongoing research; first-authored manuscript under peer review.",
  },
  {
    title: "Technology-Mediated Safety and Support",
    period: "2024–2025",
    context: "Undergraduate thesis, BRAC University",
    description: "Investigated the design of safety and support technologies for domestic abuse survivors. Led three iterative design phases, progressing from paper prototypes to a high-fidelity Figma prototype, informed by survivors, frontline professionals, and legal practitioners.",
    thesisTitle: "A Comprehensive Safety and Support Platform for Domestic Abuse Victims",
    focus: "The research explored plausible deniability, discreet authentication, functional decoy interfaces, consent-centered interactions, and cognitive accessibility.",
  },
  {
    title: "ML-Assisted Qualitative Analysis",
    period: "2024",
    context: "Individual research project",
    description: "Independently developed an exploratory NLP pipeline using text preprocessing, clustering, and association mining to investigate computational support for inductive coding and thematic analysis of qualitative interview data.",
  },
  {
    title: "Technology Adoption Among Next-Generation Farmers (HCI4D)",
    period: "2023",
    context: "Group research project",
    description: "Interviewed farmers and domain experts to investigate barriers to AI and IoT adoption in agricultural practice and proposed user-centered design strategies.",
  },
];

export const experience: {
  role: string;
  organization?: string;
  period: string;
  description?: string;
  url?: string;
  current?: boolean;
}[] = [
  { role: "Head of Design", organization: "Glosper Studio", period: "February 2026–Present", url: "https://glosperstudio.com/", description: "Leading product and interface design, visual communication, and user experience across digital projects.", current: true },
  { role: "Independent Research", period: "2025–Present", description: "Continuing research on technology-mediated safety, human agency, privacy, and discreet interaction design.", current: true },
  { role: "Research Intern", organization: "HAI (Human-Assisted AI) Lab", period: "September–December 2025", description: "Contributed to the preparation of research manuscripts on human-centered AI." },
  { role: "Undergraduate Thesis Research", organization: "BRAC University", period: "2024–2025", description: "Investigated technology-mediated safety and support for domestic abuse survivors." },
  { role: "BSc in Computer Science", organization: "BRAC University", period: "2021–2025" },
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


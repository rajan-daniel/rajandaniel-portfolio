export const site = {
  title: "Rajan Daniel",
  name: "Rajan Daniel",
  initials: "RD",
  role: "full-stack developer",
  footer: {
    left: "© 2026 Rajan Daniel",
    right: "online",
  },
};

export const nav = [
  { label: "Base", href: "/" },
  { label: "DeckDen", href: "/deckden" },
  { label: "Projects", href: "/projects" },
  { label: "Utilities", href: "/utilities" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  status: "full-stack developer",
  title: "Building software",
  accent: "with care.",
  lede: "As an engineer among the newest generation of developers, I've seen AI give engineers of every skill level a way to build and drive development at speeds never before possible. The more I have built, I've found an intuition of keeping the fundamentals I've learned close. It has been extraordinary and as I grow I hope to build with **precision, execution and care.**  \n\nCurrently developing the DeckDen, a web application for trading card players to build, track, and share their decks from multiple trading card games in one clean place.",
  primary: { label: "view deckDen", suffix: "→", href: "/deckden" },
  secondary: { label: "about me", suffix: "→", href: "/about" },
  meta: ["Elgin, IL", "United States", "UTC-6"],
  terminalTitle: "rajan@dev: ~/projects — zsh",
  terminal: [
    [["accent", "$"], ["fg", " whoami"]],
    [["muted", "rajan.daniel — full-stack developer"]],
    [],
    [["accent", "$"], ["fg", " cat stack.json"]],
    [["muted", "{"]],
    [["faint", '  "languages":'], ["muted", ' ["'], ["accent", "JavaScript"], ["muted", '", "'], ["accent", "TypeScript"], ["muted", '", "'], ["accent", "Python"], ["muted", '"],']],
    [["faint", '  "frontend":'], ["muted", '  ["React", "Next.js", "Tailwind CSS"],']],
    [["faint", '  "infra":'], ["muted", '     ["PostgreSQL", "Docker"],']],
    [["faint", '  "tooling":'], ["muted", '   ["AI", "Claude"]']],
    [["muted", "}"]],
    [],
    [["accent", "$"], ["fg", " git log --oneline -3"]],
    [["accent", "a3f9c21"], ["fg", " feat: In Progress."], ["muted", " Seeking full-time professional role. Continued development of the DeckDen, developing skills in JavaScript."]],
    [["accent", "91be07d"], ["fg", " docs: Upcoming."], ["muted", " Beta version of the DeckDen. Initial design plans of an IT asset tracking software."]],
    [["accent", "7c04d8e"], ["fg", " refactor: Direction."], ["muted", " Upcoming projects mostly revolve around exploring system architecture and design that can translate to any environment."]],
    [],
    [["accent", "$"], ["fg", " "], ["cursor", ""]],
  ],
};

export const stats = [
  { value: "1", unit: "+", label: "Years of hands-on building" },
  { value: "CIS", unit: "", label: "Graduated 2024" },
  { value: "Beta", unit: "", label: "DeckDen release, up next" },
  { value: "Open", unit: "", label: "To full-time roles" },
];

export const about = {
  photo: {
    src: "/assets/about.png",
    alt: "Portrait of Rajan Daniel",
    caption: "Rajan Daniel / 2026",
  },
  facts: [
    { label: "Location", value: "Elgin, IL" },
    { label: "GitHub", value: "rajan-daniel", href: "https://github.com/rajan-daniel" },
    { label: "LinkedIn", value: "rajandaniel", href: "https://www.linkedin.com/in/rajandaniel/" },
    { label: "X", value: "@rdanielDev", href: "https://x.com/rdanielDev" },
  ],
  bio: [
    "I'm Rajan, a full-stack developer with a background in healthcare IT. It started with building PCs as a child: an old IBM workstation turned gaming rig using a GTX 200.",
    "I graduated with a degree in Computer Information Systems in 2024, spent a year in healthcare IT, and now I'm constantly seeking the next framework or language to learn. My current focus is on building and collaborating on full-stack applications to solve and automate tasks in everyday life. Learning quickly, finishing builds, and explaining my decisions has been where I felt the most growth.",
    "Alongside coding, I find interest in competitive eSports, FPSs like Valorant and Apex Legends. I'm a musician too: I play keys, and I pre-ordered J. Cole's last album, 'The Fall Off'. I play and collect Union Arena and Yu-Gi-Oh! TCG.",
  ],
  skills: {
    title: "Core skills",
    groups: [
      { label: "Front-end", items: ["JavaScript", "TypeScript", "React", "HTML/CSS"] },
      { label: "Back-end", items: ["Python", "SQL"] },
      { label: "Other", items: ["Git", "Docker", "AI", "CI/CD"] },
    ],
  },
  education: {
    title: "Education",
    items: [
      { name: "Bachelor of Science - Computer Information Systems", year: "2024", tags: ["DeVry University", "Naperville, IL"] },
      { name: "freeCodeCamp Frontend Certification", year: "2026" },
    ],
  },
};

export const deckden = {
  title: "DeckDen",
  summary: "A deck tracker for trading card players: one account and one public profile for every game.",
  year: "2026",
  tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker"],
  preview: {
    label: "preview",
    images: [
      { src: "/assets/deckden/1.png", alt: "DeckDen deck editor showing an example Yu-Gi-Oh deck" },
      { src: "/assets/deckden/2.png", alt: "DeckDen home page: One deck tracker, multiple games." },
      { src: "/assets/deckden/3.png", alt: "DeckDen example public deck view" },
      { src: "/assets/deckden/4.png", alt: "DeckDen example profile page" }
    ],
  },
  facts: [
    { label: "Games supported", value: "2" },
    { label: "Sign-in", value: "Password or passkey" },
    { label: "Data flow", value: "Next.js Front ↔ FastAPI ↔ PostgreSQL" },
    { label: "AI access", value: "Read-only" },
  ],
  overview: [
    "A deck tracker for players who don't stick to one game. Build and save decklists for Yu-Gi-Oh! and Pokémon, search real card data, and share a public profile.",
    "**One account, every game.** A single sign-in and one public-facing profile for all the decks you build. **Secure sign-in.** Hashed passwords, JWT sessions and passkeys. **Public or private.** Set the visibility of every deck on its own. Choose to share what you want.",
    "**API card search.** Search each game’s cards through third-party APIs or an in-house database. **Quick deck editing.** Add or remove cards from your deck with a single click. **Ask your AI assistant.** Get advice on deck strategies using a local MCP server that lets Claude Desktop read your decks with a read-only token.",
  ],
  links: [
    { label: "live site", href: "https://deck-den.vercel.app" },
    { label: "source", href: "https://github.com/rajan-daniel/deckDen" },
  ],
};

export const projects = {
  title: "Projects I've Built",
  intro: "My personal projects I’m most pleased to share. Currently that’s the DeckDen alone, with more coming as they complete development.",
  items: [
    { name: deckden.title, text: deckden.summary, tags: deckden.tags, year: deckden.year, href: "/deckden" },
  ],
};

export const utilities = {
  title: "Sharp where it counts.",
  intro: "I've reached for languages, tools and frameworks that offer a pipeline to full-stack applications.",
  groups: [
    { label: "Languages", items: ["JavaScript", "TypeScript", "HTML/CSS", "Python", "SQL"] },
    { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
    { label: "Backend", items: ["FastAPI", "SQLAlchemy", "PostgreSQL"] },
    { label: "Infra", items: ["Docker", "Vercel", "Git", "CI/CD"] },
    { label: "Tooling", items: ["AI", "Claude"] },
  ],
};

export const writing = {
  title: "Notes from the terminal.",
  posts: [
    { date: "2026-11-19", title: "From RFC to merge", time: "1 min read", href: "/notes/from-rfc-to-merge" },
    { date: "2026-10-25", title: "A small trick I learned during development of DeckDen", time: "1 min read", href: "/notes/a-small-trick-i-learned-during-development-of-deckden" },
    { date: "2026-04-11", title: "freeCodeCamp certification entry", time: "1 min read", href: "/notes/freecodecamp-certification-entry" },
  ],
};

export const contact = {
  title: "Send your repos, share your projects. Any advice for me?",
  accent: "I'd love to hear about it.",
  email: "rajan.daniel.dev@gmail.com",
  send: { label: "send message", hint: "→" },
  socials: [
    { label: "github.com/rajan-daniel", href: "https://github.com/rajan-daniel" },
    { label: "linkedin", href: "https://www.linkedin.com/in/rajandaniel/" },
    { label: "x.com/rdanielDev", href: "https://x.com/rdanielDev" },
  ],
};

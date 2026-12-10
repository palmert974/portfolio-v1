// All page copy lives here so components stay presentational.

export const contact = {
  email: "TamaraPalmer013@yahoo.com",
  linkedin: "https://www.linkedin.com/in/tamara-palmer",
  github: "https://github.com/palmert974",
  location: "Dallas, TX",
  formspree: "https://formspree.io/f/xjkonjor",
};

export const resume = "/assets/Tamara-Palmer-Resume.pdf";

export const places = ["AAA Auto Club Enterprises", "Amazon", "Verizon", "Visio Lending", "United Wholesale Mortgage", "Northeastern University", "BrainStation"];

export const caseStudies = [
  {
    id: "audit",
    card: "/assets/card-audit.webp",
    badge: "Live demo",
    oneLiner: "Who holds which travel-system access, at a glance. Try it live.",
    teaser: "A read-only screen I built at AAA that shows which travel agents hold which reservation-system access, rebuilt here with made-up data so you can try it.",
    color: "teal",
    tags: ["React", "SCSS", "SQL Server", "C# .NET Web API", "Angular"],
    kicker: "Work project · rebuilt as a public demo",
    title: "Agent Access Audit",
    summary:
      "At AAA I built a read-only screen that shows managers which travel agents hold which reservation-system access. This is a public rebuild of the idea with made-up data, so you can try it below.",
    meta: [
      ["Role", "Requirements, database, API and UI"],
      ["When", "2026"],
      ["At work", "SQL Server, C# .NET Web API, Angular"],
      ["This demo", "React, SCSS, made-up data"],
    ],
    result: "Database, API and Angular screens are in team code review at AAA, with unit tests on each screen. The demo below uses made-up data.",
    links: [],
    demo: true,
    sections: [
      {
        heading: "The problem",
        body: "Access to the airline reservation system is granted through profiles with dozens of keywords. Managers had no single place to see who had what, so audits meant spreadsheets and guesswork.",
      },
      {
        heading: "What I did at AAA",
        list: [
          "Ran requirements and field-mapping sessions with the business, then kept one dated decision log.",
          "Built the SQL Server tables, load scripts and five read stored procedures.",
          "Built .NET Web API endpoints and Angular search, detail and history views with CSV export.",
          "Reworked the screen to read-only after a business review, so the data only lives in one place.",
        ],
      },
      {
        heading: "Decisions",
        list: [
          "Read-only by design: no edit buttons means no way for the screen and the source system to drift apart.",
          "I used GitHub Copilot for first drafts from versioned prompt files, then reviewed, tested and rewrote each change before code review.",
        ],
      },
      {
        heading: "What I'd do differently",
        body: "I would have shown a clickable prototype to the business before building the API. When I finally did, it changed the design from edit screens to read-only and saved a round of rework.",
      },
    ],
  },
  {
    id: "discoverus",
    card: "/assets/card-discoverus.webp",
    badge: "Capstone",
    oneLiner: "Discover unsigned artists through curated playlists.",
    teaser: "My BrainStation capstone: a full-stack platform for discovering unsigned artists, with curated playlists and a submission flow.",
    color: "pink",
    tags: ["React", "Redux", "Node.js", "Express", "Spotify API", "SASS"],
    kicker: "BrainStation capstone · full-stack",
    title: "DiscoverUs",
    summary:
      "A platform for independent musicians: discover unsigned artists, listen to curated playlists and submit music for review.",
    meta: [
      ["Role", "Solo developer"],
      ["When", "2023"],
    ],
    result: "Shipped as my BrainStation capstone and still live, with a working Spotify-powered dashboard.",
    links: [
      { label: "Live demo", href: "https://discoverous.vercel.app" },
      { label: "Code", href: "https://github.com/palmert974/CapstoneProject" },
    ],
    hero: { src: "/assets/card-discoverus.webp", alt: "DiscoverUs home page on desktop and phone" },
    gallery: [
      { src: "/assets/discoverus-browse.jpg", alt: "Browse page with benefits and artist grid" },
      { src: "/assets/discoverus-dashboard.jpg", alt: "Listener dashboard with profile header" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Unsigned artists struggle to get heard, and listeners who want new music have to dig through algorithm-driven feeds that favor big names.",
      },
      {
        heading: "What I did",
        list: [
          "Designed and built browse, artist profile, dashboard and sign-up pages in React with Redux for shared state.",
          "Built an Express API that pulls artist and track data from the Spotify API.",
          "Added a music submission flow and an admin view for reviewing submissions.",
        ],
      },
      {
        heading: "What I'd do differently",
        body: "This was my first full-stack app, and the layout shows it on wide screens. The demo uses well-known artists as placeholder data; a real launch would only feature unsigned artists. Today I'd start mobile-first with a proper grid, add loading and error states for every API call, and write tests for the submission flow.",
      },
    ],
  },
  {
    id: "planted",
    card: "/assets/card-planted.webp",
    badge: "Client project",
    oneLiner: "Custom Shopify theme for a Dallas hair studio.",
    teaser: "A custom Shopify theme for a Dallas textured-hair studio, built from a reference layout with the client's own brand.",
    color: "gold",
    tags: ["Shopify Liquid", "Tailwind CSS", "JavaScript", "Swiper", "Cloudflare DNS"],
    kicker: "Freelance client · Shopify",
    title: "Planted Hair Concepts",
    summary:
      "A custom Shopify theme for a textured-hair and trichology studio in Dallas, built to match a reference layout while keeping the client's own brand.",
    meta: [
      ["Role", "Solo developer"],
      ["When", "2026"],
    ],
    links: [],
    result: "Homepage built and in client review, with no monthly app costs and every section editable by the owner.",
    note: "The store is in private preview before launch. I'm happy to walk through it on a call.",
    hero: { src: "/assets/card-planted.webp", alt: "Planted Hair Concepts homepage on desktop and phone" },
    gallery: [
      { src: "/assets/planted-instagram.jpg", alt: "Services banner and Instagram feed section" },
      { src: "/assets/planted-about.jpg", alt: "Our Story page with the founder introduction" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "The owner loved the layout of a larger salon brand's site but needed it to feel like Planted: her logo, her photos, her service menu and a booking flow that sends new guests to a consultation first.",
      },
      {
        heading: "What I did",
        list: [
          "Built the homepage as custom Liquid sections: hero slider, service menu, founder story, Instagram band and booking calls to action.",
          "Set a five-color palette and type scale so every section reads as one brand.",
          "Pulled the real service menu and prices from the salon's booking system instead of retyping them.",
          "Traced a live-site outage to a misconfigured Cloudflare DNS record and fixed it.",
        ],
      },
      {
        heading: "Decisions",
        list: [
          "Used Swiper and a small scroll-animation library from a CDN instead of paid Shopify apps, which kept the monthly cost at zero.",
          "Kept every section editable in the Shopify theme editor so the owner can change copy and photos herself.",
        ],
      },
      {
        heading: "What I'd do differently",
        body: "My first rounds were built from screenshots and missed details the client cared about. Now I audit the reference site's real markup before writing a line, and I check each section with the client before starting the next.",
      },
    ],
  },
];

export const moreProjects = [
  {
    title: "Sonic Wave",
    tag: "Hackathon winner",
    color: "gold",
    text: "Music guessing game built in 48 hours with a partner on the iTunes Search API.",
    stack: "React, React Router, SCSS",
    img: "/assets/thumb-sonicwave.webp",
    links: [
      { label: "Live", href: "https://sonicwave-delta.vercel.app" },
      { label: "Code", href: "https://github.com/palmert974/SonicWave" },
    ],
  },
  {
    title: "TheRewind",
    tag: "Back-end",
    color: "blue",
    text: "Movie review site with secure login, star ratings and owner-only edits.",
    stack: "C#, ASP.NET Core MVC, Entity Framework, MySQL",
    img: "/assets/thumb-therewind.webp",
    links: [{ label: "Code", href: "https://github.com/palmert974/the-rewind" }],
  },
  {
    title: "iTunes ETL Pipeline",
    tag: "Data",
    color: "teal",
    text: "Extracts music data for five genres, cleans it with pandas and loads it into SQLite.",
    stack: "Python, pandas, SQLite",
    img: "/assets/thumb-itunes-etl.webp",
    links: [{ label: "Code", href: "https://github.com/palmert974/itunes-etl-pipeline" }],
  },
];

export const aaa = {
  title: "DevOps Support Analyst",
  company: "AAA Auto Club Enterprises",
  when: "Oct 2025 – Present",
  tags: ["SQL Server", "T-SQL", "SSIS", "C#", ".NET Web API", "Angular", "TypeScript", "Python", "Tableau", "Git"],
  note: "Hired full-time in July 2026 after starting as a contract developer through Workforce Opportunity Services.",
  intro:
    "I work on the Travel IT team behind the club's travel booking platform: 72 Jira stories so far across SQL Server, SSIS, C#, Angular, Python and Tableau.",
  bullets: [
    "Built an access audit screen end to end: SQL Server, .NET Web API and Angular.",
    "Fixed fare billing across four stored procedures; 10 of 10 test cases pass.",
    "Run SSIS reconciliation every 30 minutes with error handling and alerts.",
    "Ship through change requests with rollback scripts; triage vulnerability findings.",
  ],
  highlights: [
    ["Access audit screen", "SQL Server tables, five stored procedures, a .NET Web API and Angular screens with CSV export."],
    ["Per-traveler fare billing", "Fixed pricing across four stored procedures so infants and children are billed their own fare. 10 of 10 test cases pass."],
    ["Duplicate-save guard", "Angular guard plus a Web API conflict response, then removed duplicate rows and added unique indexes."],
    ["Reconciliation pipeline", "SSIS packages and stored procedures that run every 30 minutes, with error handling and alert emails."],
    ["Overbooking guard", "Stopped agents from selling full group-trip options on the booking form (C#, ASP.NET WebForms)."],
    ["Releases and security", "Ship through change requests with rollback scripts; triage vulnerability scan findings."],
  ],
};

// Earlier roles for the experience timeline. "mark" is the initials badge, "color" its accent.
export const earlierRoles = [
  {
    role: "Quality Analyst",
    company: "Visio Lending",
    when: "2022 – 2025",
    mark: "VL",
    color: "pink",
    text: "Reviewed 5,200+ loan files a year at 99.8% accuracy and automated Salesforce and Excel workflows, cutting processing time 35%.",
    tags: ["Quality assurance", "Salesforce", "Excel automation", "Mentoring"],
  },
  {
    role: "Mortgage Underwriter / Analyst",
    company: "United Wholesale Mortgage",
    when: "2021 – 2022",
    mark: "UW",
    color: "blue",
    text: "Analyzed income, asset and credit data against investor guidelines.",
    tags: ["Data analysis", "Risk review"],
  },
  {
    role: "Technical Analyst",
    company: "Verizon",
    when: "2019 – 2020",
    mark: "VZ",
    color: "gold",
    text: "Resolved incidents in ServiceNow and Salesforce and onboarded 50+ business clients at 120% of target.",
    tags: ["ServiceNow", "Incident management", "Client onboarding"],
  },
  {
    role: "Technical Analyst",
    company: "Amazon",
    when: "2015 – 2019",
    mark: "AM",
    color: "teal",
    text: "Supported 1,000+ clients at a 98% resolution rate and wrote knowledge-base articles.",
    tags: ["Technical support", "Documentation"],
  },
];

// Stops on the route map in the About section.
export const journey = [
  { color: "gold", year: "Roots", place: "Detroit and Jamaica", text: "Where I'm from." },
  { color: "blue", year: "2015", place: "Amazon", text: "Technical support for 1,000+ clients." },
  { color: "blue", year: "2019", place: "Verizon", text: "Business clients and incident tickets." },
  { color: "pink", year: "2021", place: "Mortgage quality", text: "Underwriting, then 99.8% accuracy in QA." },
  { color: "teal", year: "2023", place: "BrainStation", text: "Software engineering bootcamp. Chase Scholarship." },
  { color: "teal", year: "2024", place: "Northeastern", text: "B.S. in IT. One of the Miami campus's first graduates." },
  { color: "teal", year: "2025", place: "WOS cohort", text: "Selected for a developer training cohort." },
  { color: "green", year: "Now", place: "AAA Travel IT", text: "Developer on the club's travel booking platform." },
];

export const highlights = [
  { src: "/assets/Graduationpic.webp", alt: "Tamara at her Northeastern University graduation", title: "One of the first graduates of Northeastern's Miami campus", text: "B.S. in Information Technology, 2024, Dean's List. First in my family to graduate college.", link: { label: "Read the Northeastern News story", href: "https://news.northeastern.edu/2025/01/15/miami-campus-first-graduates/" } },
  { src: "/assets/AfroTech.jpeg", alt: "Tamara at the AFROTECH conference", title: "Speaking and community", text: "Spoke at React Miami and eMerge Americas about changing careers into tech. Women's History Month panelist. AFROTECH 2024." },
  { src: "/assets/wos-cohort-headshot-group.jpg", alt: "Tamara with her Workforce Opportunity Services cohort", title: "My WOS cohort, 2025", text: "A software development training cohort that led to my placement at AAA." },
  { src: "/assets/WOS.jpeg", alt: "The full Workforce Opportunity Services cohort", title: "From cohort to full-time hire", text: "Started at AAA as a contractor and was hired full-time in July 2026." },
  { src: "/assets/volunteer-minnies-group.jpg", alt: "AAA volunteer team at Minnie's Food Pantry", title: "Giving back with my team", text: "Volunteering with AAA colleagues at Minnie's Food Pantry, December 2026." },
  { src: "/assets/volunteer-minnies-packing.jpg", alt: "Tamara packing food donations", title: "Packing food for local families", text: "Sorting donations at Minnie's Food Pantry." },
  { src: "/assets/Global.jpeg", alt: "Northeastern Global Recreation Ambassador profile card", title: "Global Recreation Ambassador", text: "Represented Northeastern's Miami campus. Also AmeriCorps and Habitat for Humanity." },
];

// Skills shown as logo tiles. Logos come from the MIT-licensed Devicon set; tiles
// without a logo show the first letters instead. "use" is where I used it this year.
const ICONS = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

export const skillGroups = [
  ["all", "All"],
  ["frontend", "Front-end"],
  ["backend", "Back-end"],
  ["data", "Data"],
  ["delivery", "Testing and delivery"],
  ["security", "Security and AI"],
];

export const skillTiles = [
  { name: "React", top: true, group: "frontend", icon: `${ICONS}/react/react-original.svg`, use: "This portfolio, DiscoverUs, demos" },
  { name: "Angular", top: true, group: "frontend", icon: `${ICONS}/angular/angular-original.svg`, use: "Access audit screens at AAA" },
  { name: "TypeScript", top: true, group: "frontend", icon: `${ICONS}/typescript/typescript-original.svg`, use: "Angular components and tests" },
  { name: "JavaScript", group: "frontend", icon: `${ICONS}/javascript/javascript-original.svg`, use: "React apps, Shopify theme" },
  { name: "Sass / SCSS", group: "frontend", icon: `${ICONS}/sass/sass-original.svg`, use: "BEM, mobile-first layouts" },
  { name: "HTML", group: "frontend", icon: `${ICONS}/html5/html5-original.svg`, use: "Semantic, accessible markup" },
  { name: "CSS", group: "frontend", icon: `${ICONS}/css3/css3-original.svg`, use: "Theming and responsive design" },
  { name: "Vite", group: "frontend", icon: `${ICONS}/vitejs/vitejs-original.svg`, use: "Builds for React projects" },
  { name: "Shopify Liquid", group: "frontend", icon: null, use: "Custom theme sections" },
  { name: "C#", top: true, group: "backend", icon: `${ICONS}/csharp/csharp-original.svg`, use: "Web API and WebForms at AAA" },
  { name: ".NET", top: true, group: "backend", icon: `${ICONS}/dotnetcore/dotnetcore-original.svg`, use: "ASP.NET Core Web API endpoints" },
  { name: "Node.js", group: "backend", icon: `${ICONS}/nodejs/nodejs-original.svg`, use: "DiscoverUs API" },
  { name: "Express", group: "backend", icon: `${ICONS}/express/express-original.svg`, use: "REST routes for DiscoverUs" },
  { name: "Entity Framework", group: "backend", icon: null, use: "TheRewind data access" },
  { name: "SQL Server", top: true, group: "data", icon: `${ICONS}/microsoftsqlserver/microsoftsqlserver-original.svg`, use: "Stored procedures, tuning, fixes" },
  { name: "T-SQL", top: true, group: "data", icon: null, use: "My most-used language this year" },
  { name: "SSIS", top: true, group: "data", icon: null, use: "Reconciliation packages every 30 min" },
  { name: "Python", top: true, group: "data", icon: `${ICONS}/python/python-original.svg`, use: "Daily booking data job, test runners" },
  { name: "pandas", group: "data", icon: `${ICONS}/pandas/pandas-original.svg`, use: "iTunes ETL pipeline" },
  { name: "Tableau", top: true, group: "data", icon: null, use: "Reports and data sources" },
  { name: "Git", top: true, group: "delivery", icon: `${ICONS}/git/git-original.svg`, use: "Branch per story" },
  { name: "GitHub", group: "delivery", icon: `${ICONS}/github/github-original.svg`, use: "Pull requests and reviews" },
  { name: "Jasmine", top: true, group: "delivery", icon: `${ICONS}/jasmine/jasmine-original.svg`, use: "Angular unit tests" },
  { name: "Swagger", group: "delivery", icon: `${ICONS}/swagger/swagger-original.svg`, use: "API testing" },
  { name: "UAT and regression", group: "delivery", icon: null, use: "Before every release" },
  { name: "Change requests", group: "delivery", icon: null, use: "Deploy and rollback scripts" },
  { name: "Jira", group: "delivery", icon: `${ICONS}/jira/jira-original.svg`, use: "72 stories this year" },
  { name: "Vercel", group: "delivery", icon: `${ICONS}/vercel/vercel-original.svg`, use: "Hosting my projects" },
  { name: "Vulnerability scanning", group: "security", icon: null, use: "Triage and fix planning" },
  { name: "Secure packages", group: "security", icon: null, use: "Scanned package library only" },
  { name: "Privileged access", group: "security", icon: null, use: "Production server access" },
  { name: "Log monitoring", group: "security", icon: null, use: "Process logging" },
  { name: "AWS", group: "security", icon: null, use: "Team chatbot account" },
  { name: "GitHub Copilot", group: "security", icon: null, use: "First drafts, then my review" },
  { name: "Claude Code", group: "security", icon: null, use: "Tests, docs, checks" },
];

// Analysis and investigation work at AAA, stated with the numbers behind it.
export const analysis = [
  { figure: "16,800", title: "Booking reconciliation", color: "teal", text: "Compared airline bookings across the reservation system, the booking platform and accounting, then sorted about 16,800 records into reconciled, portal-only and missing." },
  { figure: "379", title: "Commission root cause", color: "pink", text: "Followed a 19-step query trail across eight stored procedures and found four separate causes behind 379 orphan commission records." },
  { figure: "49%", title: "Report performance", color: "gold", text: "Timed a 16-minute report row by row, found a function running once per row, ruled out index changes and partnered on a rewrite that cut the runtime 49% in testing." },
  { figure: "22,871", title: "Data validation", color: "blue", text: "Checked every cancelled airline booking after a system migration and confirmed the data was flowing correctly, so no fix was needed." },
  { figure: "269 of 407", title: "Impact sizing", color: "green", text: "Measured how many commissions an office merge routed to the wrong branch so the business could size the fix before any code changed." },
  { figure: "0 rows lost", title: "Tableau reporting", color: "teal", text: "Built and updated Tableau reports and rebuilt a data source with a bad join, proving the fix with row counts before publishing." },
];

export const recognition = [
  "Chase Scholarship, BrainStation (GPA 4.0)",
  "Hackathon winner, Sonic Wave",
  "Dean's List, Northeastern University",
  "AWS IT and Google UX Design certificates",
];

// Personal side of the About section, in my own words.
export const partAnalyst = ["Quality assurance", "SQL and data checks", "Root cause analysis", "UAT test scripts", "Tableau reports", "Asking \"what if?\""];
export const partDeveloper = ["React and Angular", "C# and .NET Web APIs", "SQL Server and SSIS", "Python automation", "Responsive SCSS", "Shipping it"];

export const randomFacts = [
  "Music is always on while I code.",
  "I love to travel and see new places.",
  "Family time is my favorite time.",
  "I can sing, and I'll prove it at karaoke.",
  "I'm a good cook. Ask my family.",
  "Detroit raised, with Jamaican roots.",
];

// Playful chart: level out of 100.
export const funSkills = [
  { label: "SQL", level: 95, color: "teal" },
  { label: "Singing", level: 90, color: "pink" },
  { label: "Cooking", level: 92, color: "gold" },
  { label: "React", level: 85, color: "blue" },
  { label: "Travel", level: 88, color: "green" },
];

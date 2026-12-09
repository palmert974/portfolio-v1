// All page copy lives here so components stay presentational.

export const contact = {
  email: "TamaraPalmer013@yahoo.com",
  linkedin: "https://www.linkedin.com/in/tamara-palmer",
  github: "https://github.com/palmert974",
  location: "Dallas, TX",
  formspree: "https://formspree.io/f/xjkonjor",
};

export const resumes = [
  { label: "Software Developer", file: "/assets/Tamara-Palmer-Resume-Developer.pdf" },
  { label: "Data Analyst / Engineer", file: "/assets/Tamara-Palmer-Resume-Data.pdf" },
  { label: "QA / Application Support", file: "/assets/Tamara-Palmer-Resume-QA-Support.pdf" },
];

export const caseStudies = [
  {
    id: "planted",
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
    hero: { src: "/assets/planted-home.jpg", alt: "Planted Hair Concepts homepage with a consultation hero banner" },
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
  {
    id: "audit",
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
    result: "In code review at AAA with 128 access profiles loaded and 26+ unit tests passing. The demo below uses made-up data.",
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
          "Reworked the screen to read-only after a business review, so the reservation system stays the single source of truth.",
        ],
      },
      {
        heading: "Decisions",
        list: [
          "Read-only by design: no edit buttons means no way for the screen and the source system to drift apart.",
          "Built with GitHub Copilot agent mode from versioned prompt files, then reviewed and unit tested every change before code review.",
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
    hero: { src: "/assets/discoverus-showcase.jpg", alt: "DiscoverUs playlist dashboard on desktop and the home screen on a phone" },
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
        body: "This was my first full-stack app, and the layout shows it on wide screens. Today I'd start mobile-first with a proper grid, add loading and error states for every API call, and write tests for the submission flow.",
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
    img: "/assets/cover-sonicwave.jpg",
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
    img: "/assets/thumb-therewind.jpg",
    links: [{ label: "Code", href: "https://github.com/palmert974/the-rewind" }],
  },
  {
    title: "iTunes ETL Pipeline",
    tag: "Data",
    color: "teal",
    text: "Extracts music data for five genres, cleans it with pandas and loads it into SQLite.",
    stack: "Python, pandas, SQLite",
    img: "/assets/thumb-itunes-etl.jpg",
    links: [{ label: "Code", href: "https://github.com/palmert974/itunes-etl-pipeline" }],
  },
  {
    title: "TuneTracker",
    tag: "Front-end",
    color: "pink",
    text: "Music library tracker with add, favorite, filter and delete.",
    stack: "React, Vite",
    img: "/assets/cover-tunetracker.jpg",
    links: [
      { label: "Live", href: "https://tunetracker-one.vercel.app" },
      { label: "Code", href: "https://github.com/palmert974/TuneTracker" },
    ],
  },
  {
    title: "BandSite",
    tag: "Front-end",
    color: "pink",
    text: "Responsive multi-page site built from a design comp, with a live comment form.",
    stack: "HTML, SCSS, JavaScript",
    img: "/assets/cover-bandsite.jpg",
    links: [
      { label: "Live", href: "https://bandsite-black.vercel.app/index-bootstrap.html" },
      { label: "Code", href: "https://github.com/palmert974/bandsite" },
    ],
  },
];

export const aaa = {
  title: "DevOps Support Analyst",
  company: "AAA Auto Club Enterprises",
  when: "Oct 2025 – Present",
  note: "Hired full-time in July 2026 after starting as a contract developer through Workforce Opportunity Services.",
  intro:
    "I work on the Travel IT team behind the club's travel booking platform: 72 Jira stories so far across SQL Server, SSIS, C#, Angular, Python and Tableau.",
  highlights: [
    ["Booking reconciliation pipeline", "Python, SSIS and SQL Server compare airline bookings across three systems every 30 minutes, about 16,800 records."],
    ["Per-traveler fare billing", "Fixed pricing across four stored procedures so infants and children are billed their own fare. 10 of 10 test cases pass."],
    ["Report speed-up", "Found a per-row function behind a 16-minute report and partnered on the rewrite: 49% faster in testing."],
    ["Commission root cause", "Traced orphan commission records to four code paths across eight stored procedures (379 bookings)."],
    ["Overbooking guard", "Stopped agents from selling full group-trip options on the booking form (C#, ASP.NET WebForms)."],
    ["Releases and security", "Ship through change requests with rollback scripts; triage Snyk vulnerability findings."],
  ],
};

export const earlierRoles = [
  ["Quality Analyst", "Visio Lending", "2022 – 2025", "Reviewed 5,200+ loan files a year at 99.8% accuracy; automated Salesforce and Excel workflows, cutting processing time 35%."],
  ["Mortgage Underwriter", "United Wholesale Mortgage", "2021 – 2022", "Analyzed income, asset and credit data against investor guidelines."],
  ["Technical Analyst", "Verizon", "2019 – 2020", "Resolved incidents in ServiceNow and Salesforce; onboarded 50+ business clients at 120% of target."],
  ["Technical Analyst", "Amazon", "2015 – 2019", "Supported 1,000+ clients at a 98% resolution rate and wrote knowledge-base articles."],
];

// Stops on the route map in the About section.
export const journey = [
  { color: "gold", year: "Roots", place: "Detroit and Jamaica", text: "Where I'm from." },
  { color: "blue", year: "2015", place: "Amazon", text: "Technical support. Learned to solve problems fast." },
  { color: "blue", year: "2019", place: "Verizon", text: "Business clients and incident tickets." },
  { color: "pink", year: "2021", place: "Mortgage quality", text: "Underwriting, then 99.8% accuracy in QA." },
  { color: "teal", year: "2023", place: "BrainStation", text: "Software engineering bootcamp. Chase Scholarship." },
  { color: "teal", year: "2024", place: "Northeastern", text: "B.S. in IT. One of the Miami campus's first graduates." },
  { color: "teal", year: "2025", place: "WOS cohort", text: "Selected for a developer training cohort." },
  { color: "green", year: "Now", place: "AAA Travel IT", text: "Building the systems behind a travel platform." },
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

// Languages used in 2025-2026, each with where it was used (proof over a bare list).
export const languages = [
  { name: "T-SQL", color: "teal", use: "Stored procedures, views, reconciliation, data fixes and query tuning on SQL Server" },
  { name: "C#", color: "blue", use: ".NET Web API endpoints and ASP.NET WebForms booking screens" },
  { name: "TypeScript", color: "blue", use: "Angular search, detail and history screens with unit tests" },
  { name: "JavaScript", color: "gold", use: "React apps, this portfolio and Shopify theme behavior" },
  { name: "Python", color: "green", use: "Daily booking data job, test runners and data checks" },
  { name: "SCSS / CSS", color: "pink", use: "BEM, mobile-first layouts and theming" },
  { name: "HTML", color: "pink", use: "Semantic, accessible markup" },
  { name: "Liquid", color: "gold", use: "Custom Shopify theme sections" },
];

export const stack = [
  ["Front-end", ["React", "Angular", "TypeScript", "SCSS / BEM", "Responsive design", "Accessibility", "Vite"]],
  ["Back-end", ["C#", ".NET Web API", "ASP.NET WebForms", "ASP.NET Core MVC", "Entity Framework", "Node.js", "Express", "REST APIs"]],
  ["Data and ETL", ["SQL Server", "T-SQL", "Stored procedures", "SSIS", "Python", "pandas", "Excel", "Data reconciliation", "Query tuning"]],
  ["Reporting", ["Tableau Desktop", "Tableau Cloud", "Excel", "SharePoint", "draw.io diagrams"]],
  ["Testing and QA", ["Jasmine / Karma", "Rolled-back SQL test scripts", "UAT", "Regression testing", "Swagger"]],
  ["DevOps and security", ["Git", "GitHub pull requests", "Change requests (BMC Helix)", "Control-M", "IIS", "Snyk", "Nexus", "CyberArk", "Splunk"]],
  ["Cloud and AI", ["AWS", "Amazon Bedrock", "Vercel", "GitHub Copilot", "Claude Code"]],
  ["Work tools", ["Jira", "Confluence", "ServiceNow", "Salesforce", "Sabre", "Visual Studio 2022", "VS Code", "SSMS"]],
];

// Analysis and investigation work at AAA, stated with the numbers behind it.
export const analysis = [
  { figure: "3 systems", title: "Booking reconciliation", color: "teal", text: "Compared airline bookings across the reservation system, the booking platform and accounting, then sorted about 16,800 records into reconciled, portal-only and missing." },
  { figure: "379", title: "Commission root cause", color: "pink", text: "Followed a 19-step query trail across eight stored procedures and found four separate causes behind orphan commission records worth about $168K." },
  { figure: "49%", title: "Report performance", color: "gold", text: "Timed a 16-minute report row by row, found a function running once per row, ruled out index changes and partnered on a rewrite that cut the runtime 49% in testing." },
  { figure: "22,871", title: "Data validation", color: "blue", text: "Checked every cancelled airline booking after a system migration and confirmed the data was flowing correctly, so no fix was needed." },
  { figure: "269 of 407", title: "Impact sizing", color: "green", text: "Measured how many commissions an office merge routed to the wrong branch so the business could size the fix before any code changed." },
  { figure: "Tableau", title: "Reporting", color: "teal", text: "Built and updated Tableau reports and rebuilt a data source with a bad join, proving the fix with row counts before publishing." },
];

export const recognition = [
  "Chase Scholarship, BrainStation (GPA 4.0)",
  "Hackathon winner, Sonic Wave",
  "Dean's List, Northeastern University",
  "AWS IT and Google UX Design certificates",
];

export const references = [
  ["Kiesha Tave", "Mentor, AAA Auto Club Enterprises"],
  ["Nikolai Kisil", "Teammate, AAA Travel IT"],
  ["DeVon Cosby", "Scrum Master, AAA Travel IT"],
];

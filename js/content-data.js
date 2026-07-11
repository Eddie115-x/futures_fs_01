/* ============================================================
   Site content — single source of truth.
   Edit via /admin.html, then export and replace this file to
   publish changes for everyone.
   ============================================================ */
window.DEFAULT_CONTENT = {
  "meta": {
    "title": "Adrian Obadiah — Full-Stack Developer",
    "description": "Adrian Obadiah is a full-stack developer based in Suva, Fiji, building web and mobile applications with JavaScript, TypeScript, Next.js, and more."
  },
  "brand": {
    "initials": "AO",
    "name": "Adrian Obadiah"
  },
  "nav": [
    { "id": "about", "label": "About" },
    { "id": "skills", "label": "Skills" },
    { "id": "projects", "label": "Projects" },
    { "id": "experience", "label": "Experience" },
    { "id": "contact", "label": "Contact" }
  ],
  "socials": [
    { "type": "github", "label": "GitHub", "href": "https://github.com/Eddie115-x" },
    { "type": "email", "label": "Email", "href": "mailto:adrianobadiah4@gmail.com" },
    { "type": "website", "label": "Website", "href": "https://www.adrianobadiah.com" }
  ],
  "hero": {
    "eyebrow": "Full-Stack Developer · Suva, Fiji",
    "heading": "Building reliable web & mobile products, end to end.",
    "lede": "I'm Adrian — a developer who enjoys taking ideas from a blank repository to a deployed product. I work across the stack with JavaScript, TypeScript, and Next.js, with a growing focus on clean architecture and thoughtful user experience.",
    "ctas": [
      { "label": "View my work", "href": "#projects", "style": "primary" },
      { "label": "Get in touch", "href": "#contact", "style": "ghost" }
    ],
    "code": {
      "filename": "developer.ts",
      "content": "const adrian = {\n  location: \"Suva, Fiji\",\n  stack: [\"TypeScript\", \"Next.js\",\n          \"Node\", \"Java\", \"Python\"],\n  focus: \"full-stack development\",\n  openToWork: true,\n};"
    }
  },
  "about": {
    "label": "About",
    "heading": "A developer who ships",
    "paragraphs": [
      "I'm a software developer from Suva, Fiji, studying at the University of the South Pacific and building real-world projects alongside my degree. My path so far has taken me from Java coursework and algorithm assignments through to full-stack e-commerce applications with Next.js, Prisma, and Tailwind CSS.",
      "What I care about most is finishing things properly: readable code, sensible architecture, and interfaces that respect the people using them. Whether it's an Android app built with a team or a solo web project, I aim for work that's deployable — not just demoable."
    ],
    "facts": [
      { "label": "Based in", "value": "Suva, Fiji (UTC+12)" },
      { "label": "Education", "value": "University of the South Pacific" },
      { "label": "Focus", "value": "Full-stack web & mobile" },
      { "label": "Status", "value": "Open to opportunities", "status": true }
    ]
  },
  "skills": {
    "label": "Skills",
    "heading": "Tools I work with",
    "groups": [
      { "title": "Frontend", "items": ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML & CSS", "SCSS"] },
      { "title": "Backend", "items": ["Node.js", "Prisma", "REST APIs", "ASP.NET", "PHP / Laravel", "SQL"] },
      { "title": "Languages", "items": ["JavaScript", "TypeScript", "Java", "Python", "C#"] },
      { "title": "Mobile & Tools", "items": ["Android Studio", "Git & GitHub", "Vercel", "VS Code", "Sockets / Networking"] }
    ]
  },
  "projects": {
    "label": "Projects",
    "heading": "Selected work",
    "sub": "A few things I've designed, built, and shipped.",
    "moreLabel": "See all repositories on GitHub →",
    "moreHref": "https://github.com/Eddie115-x?tab=repositories",
    "items": [
      {
        "title": "Full-Stack E-Commerce App",
        "description": "A complete online store built with Next.js and TypeScript — product catalogue, cart, and checkout flow backed by a Prisma data layer.",
        "icon": "cart",
        "tags": ["Next.js", "TypeScript", "Prisma", "Tailwind"],
        "github": "https://github.com/Eddie115-x/ecommerce-nextjs-fullstack-app"
      },
      {
        "title": "Mini E-Commerce Store Front",
        "description": "A lightweight storefront developed for the Future Interns fellowship — product listings, filtering, and a responsive shopping experience in vanilla JavaScript.",
        "icon": "store",
        "tags": ["JavaScript", "HTML/CSS", "Responsive UI"],
        "github": "https://github.com/Eddie115-x/FUTURES_FS_02"
      },
      {
        "title": "USP GPA Calculator",
        "description": "A utility for University of the South Pacific students to compute their GPA instantly — built to scratch my own itch and shared with classmates.",
        "icon": "doc",
        "tags": ["JavaScript", "Web App"],
        "github": "https://github.com/Eddie115-x/USP-GPA-calculator"
      },
      {
        "title": "Market Manager",
        "description": "An Android application for managing market vendors and stalls, built in Android Studio as a university team project.",
        "icon": "phone",
        "tags": ["Java", "Android", "Teamwork"],
        "github": "https://github.com/Eddie115-x/Market-Manager"
      },
      {
        "title": "Tutorial Management System",
        "description": "A client–server tutorial management program written in Python using raw sockets — hands-on work with networking fundamentals below the framework level.",
        "icon": "wave",
        "tags": ["Python", "Sockets", "Networking"],
        "github": "https://github.com/Eddie115-x/Tutorial-Mgt-System"
      },
      {
        "title": "N-Queen Solver",
        "description": "A backtracking solver for the classic N-Queens problem, written in Java — an exercise in recursion, pruning, and algorithmic thinking.",
        "icon": "grid",
        "tags": ["Java", "Algorithms"],
        "github": "https://github.com/Eddie115-x/N-Queen-Solver"
      }
    ]
  },
  "timeline": {
    "label": "Experience & Education",
    "heading": "Where I've been",
    "items": [
      {
        "meta": "2025 — Present",
        "title": "Full-Stack Web Development Fellow · Future Interns",
        "description": "Completing a structured series of full-stack build tasks — from this portfolio site to a mini e-commerce storefront — delivering deployable projects on real deadlines."
      },
      {
        "meta": "Ongoing",
        "title": "Independent Projects & Freelance Builds",
        "description": "Designing and shipping personal products end to end: full-stack e-commerce with Next.js and Prisma, developer tooling, and utilities used by fellow students."
      },
      {
        "meta": "Undergraduate",
        "title": "The University of the South Pacific · Suva, Fiji",
        "description": "Studying computing science and information systems — coursework spanning algorithms, networking, databases, and collaborative software projects."
      }
    ]
  },
  "contact": {
    "label": "Contact",
    "heading": "Let's build something",
    "sub": "I'm open to internships, junior roles, and freelance projects. The fastest way to reach me is email — I usually reply within a day.",
    "actions": [
      { "label": "adrianobadiah4@gmail.com", "href": "mailto:adrianobadiah4@gmail.com", "style": "primary" },
      { "label": "GitHub · Eddie115-x", "href": "https://github.com/Eddie115-x", "style": "ghost" }
    ]
  },
  "footer": {
    "left": "© {year} Adrian Obadiah · Suva, Fiji",
    "right": "Designed & built by hand — no templates."
  }
};

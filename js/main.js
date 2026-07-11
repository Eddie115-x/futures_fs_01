/* ============================================================
   Renders the whole site from window.DEFAULT_CONTENT, with any
   locally-saved CMS edits (localStorage) taking precedence.
   ============================================================ */

const CONTENT_KEY = "ao-cms-content";

function loadContent() {
  try {
    const raw = localStorage.getItem(CONTENT_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {
    /* corrupt local data — fall back to defaults */
  }
  return window.DEFAULT_CONTENT;
}

/* ---------- Theme (runs before paint) ---------- */
(function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
  if (localStorage.getItem("sidebar") === "collapsed") {
    document.documentElement.setAttribute("data-sidebar", "collapsed");
  }
})();

/* ---------- Tiny DOM helpers ---------- */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === "text") node.textContent = v;
    else if (k === "html") node.innerHTML = v;
    else node.setAttribute(k, v);
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    node.append(child);
  }
  return node;
}

const ICONS = {
  github:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>',
  email:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  website:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56z"/></svg>',
  /* nav icons */
  about:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  skills:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 10 6-10 6L2 8z"/><path d="m2 14 10 6 10-6"/></svg>',
  projects:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  experience:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  contact:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"/></svg>',
  /* project icons */
  cart:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2.5 3h3l2.6 12.6a2 2 0 0 0 2 1.4h8.7a2 2 0 0 0 2-1.5l1.7-8H6.1"/></svg>',
  store:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/></svg>',
  doc:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h8M8 14h4"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
  wave:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h4l2-8 3 16 2-8h3"/></svg>',
  grid:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
  code:
    '<svg viewBox="0 0 24 24" width="ICON" height="ICON" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
};

function icon(name, size = 18) {
  const src = ICONS[name] || ICONS.code;
  return src.replaceAll('"ICON"', `"${size}"`);
}

function eyebrowText(index, label) {
  return `${String(index).padStart(2, "0")} — ${label}`;
}

/* Minimal syntax highlighting for the hero code card. */
function highlightCode(source) {
  const escaped = source
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .replace(/(&quot;|")([^"]*)(")/g, '<span class="tok-str">"$2"</span>')
    .replace(/\b(const|let|var|function|return|true|false|null)\b/g, '<span class="tok-kw">$1</span>');
}

/* ---------- Section renderers ---------- */
function renderSidebar(content) {
  const navMenu = document.getElementById("nav-menu");
  navMenu.replaceChildren(
    ...content.nav.map((item) =>
      el("li", {}, [
        el("a", { href: `#${item.id}`, title: item.label }, [
          el("span", { class: "nav-icon", html: icon(item.id, 18), "aria-hidden": "true" }),
          el("span", { class: "nav-label", text: item.label }),
        ]),
      ])
    )
  );

  const socials = document.getElementById("sidebar-socials");
  socials.replaceChildren(
    ...content.socials.map((s) =>
      el("li", {}, [
        el("a", {
          href: s.href,
          "aria-label": s.label,
          title: s.label,
          ...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}),
          html: icon(s.type, 18),
        }),
      ])
    )
  );

  document.getElementById("brand-mark").textContent = content.brand.initials;
  document.getElementById("brand-name").textContent = content.brand.name;
  document.getElementById("mobile-brand").textContent = content.brand.name;
}

function renderHero(content) {
  const hero = document.getElementById("hero");
  const h = content.hero;
  hero.replaceChildren(
    el("div", { class: "container hero-grid" }, [
      el("div", { class: "hero-copy reveal" }, [
        el("p", { class: "eyebrow", text: h.eyebrow }),
        el("h1", { text: h.heading }),
        el("p", { class: "lede", text: h.lede }),
        el(
          "div",
          { class: "hero-cta" },
          h.ctas.map((c) =>
            el("a", { class: `btn btn-${c.style === "primary" ? "primary" : "ghost"}`, href: c.href, text: c.label })
          )
        ),
      ]),
      el("div", { class: "hero-panel reveal", "aria-hidden": "true" }, [
        el("div", { class: "code-card" }, [
          el("div", { class: "code-card-bar" }, [
            el("span"),
            el("span"),
            el("span"),
            el("em", { text: h.code.filename }),
          ]),
          el("pre", {}, [el("code", { html: highlightCode(h.code.content) })]),
        ]),
      ]),
    ])
  );
}

function renderAbout(content, sectionNo) {
  const a = content.about;
  document.getElementById("about").replaceChildren(
    el("div", { class: "container" }, [
      el("header", { class: "section-header reveal" }, [
        el("p", { class: "eyebrow", text: eyebrowText(sectionNo, a.label) }),
        el("h2", { text: a.heading }),
      ]),
      el("div", { class: "about-grid" }, [
        el(
          "div",
          { class: "about-copy reveal" },
          a.paragraphs.map((p) => el("p", { text: p }))
        ),
        el(
          "dl",
          { class: "about-facts reveal" },
          a.facts.map((f) =>
            el("div", {}, [
              el("dt", { text: f.label }),
              el("dd", {}, [
                f.status ? el("span", { class: "status-dot", "aria-hidden": "true" }) : null,
                f.value,
              ]),
            ])
          )
        ),
      ]),
    ])
  );
}

function renderSkills(content, sectionNo) {
  const s = content.skills;
  document.getElementById("skills").replaceChildren(
    el("div", { class: "container" }, [
      el("header", { class: "section-header reveal" }, [
        el("p", { class: "eyebrow", text: eyebrowText(sectionNo, s.label) }),
        el("h2", { text: s.heading }),
      ]),
      el(
        "div",
        { class: "skills-grid" },
        s.groups.map((g) =>
          el("article", { class: "skill-card reveal" }, [
            el("h3", { text: g.title }),
            el(
              "ul",
              { class: "chip-list" },
              g.items.map((item) => el("li", { text: item }))
            ),
          ])
        )
      ),
    ])
  );
}

function renderProjects(content, sectionNo) {
  const p = content.projects;
  document.getElementById("projects").replaceChildren(
    el("div", { class: "container" }, [
      el("header", { class: "section-header reveal" }, [
        el("p", { class: "eyebrow", text: eyebrowText(sectionNo, p.label) }),
        el("h2", { text: p.heading }),
        el("p", { class: "section-sub", text: p.sub }),
      ]),
      el(
        "div",
        { class: "projects-grid" },
        p.items.map((proj) =>
          el("article", { class: "project-card reveal" }, [
            el("div", { class: "project-top" }, [
              el("span", { class: "project-icon", "aria-hidden": "true", html: icon(proj.icon, 22) }),
              proj.github
                ? el("div", { class: "project-links" }, [
                    el("a", {
                      href: proj.github,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": `${proj.title} on GitHub`,
                      html: icon("github", 18),
                    }),
                  ])
                : null,
            ]),
            el("h3", { text: proj.title }),
            el("p", { text: proj.description }),
            el(
              "ul",
              { class: "tag-list" },
              proj.tags.map((t) => el("li", { text: t }))
            ),
          ])
        )
      ),
      p.moreHref
        ? el("p", { class: "projects-more reveal" }, [
            el("a", {
              class: "btn btn-ghost",
              href: p.moreHref,
              target: "_blank",
              rel: "noopener noreferrer",
              text: p.moreLabel,
            }),
          ])
        : null,
    ])
  );
}

function renderTimeline(content, sectionNo) {
  const t = content.timeline;
  document.getElementById("experience").replaceChildren(
    el("div", { class: "container" }, [
      el("header", { class: "section-header reveal" }, [
        el("p", { class: "eyebrow", text: eyebrowText(sectionNo, t.label) }),
        el("h2", { text: t.heading }),
      ]),
      el(
        "ol",
        { class: "timeline" },
        t.items.map((item) =>
          el("li", { class: "timeline-item reveal" }, [
            el("div", { class: "timeline-meta", text: item.meta }),
            el("div", { class: "timeline-body" }, [
              el("h3", { text: item.title }),
              el("p", { text: item.description }),
            ]),
          ])
        )
      ),
    ])
  );
}

function renderContact(content, sectionNo) {
  const c = content.contact;
  document.getElementById("contact").replaceChildren(
    el("div", { class: "container contact-wrap reveal" }, [
      el("p", { class: "eyebrow", text: eyebrowText(sectionNo, c.label) }),
      el("h2", { text: c.heading }),
      el("p", { class: "section-sub", text: c.sub }),
      el(
        "div",
        { class: "contact-actions" },
        c.actions.map((a) =>
          el("a", {
            class: `btn btn-${a.style === "primary" ? "primary" : "ghost"}`,
            href: a.href,
            ...(a.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}),
            text: a.label,
          })
        )
      ),
    ])
  );
}

function renderFooter(content) {
  const year = String(new Date().getFullYear());
  document.getElementById("footer-inner").replaceChildren(
    el("p", { text: content.footer.left.replace("{year}", year) }),
    el("p", { class: "footer-note", text: content.footer.right })
  );
}

function renderAll(content) {
  document.title = content.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", content.meta.description);
  renderSidebar(content);
  renderHero(content);
  renderAbout(content, 1);
  renderSkills(content, 2);
  renderProjects(content, 3);
  renderTimeline(content, 4);
  renderContact(content, 5);
  renderFooter(content);
}

/* ---------- Behaviour ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  renderAll(loadContent());

  document.querySelectorAll(".theme-toggle").forEach((btn) =>
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    })
  );

  // Sidebar collapse (desktop)
  const collapseBtn = document.querySelector(".sidebar-collapse");
  collapseBtn?.addEventListener("click", () => {
    const collapsed = root.getAttribute("data-sidebar") === "collapsed";
    if (collapsed) {
      root.removeAttribute("data-sidebar");
      localStorage.removeItem("sidebar");
    } else {
      root.setAttribute("data-sidebar", "collapsed");
      localStorage.setItem("sidebar", "collapsed");
    }
    collapseBtn.setAttribute("aria-label", collapsed ? "Collapse sidebar" : "Expand sidebar");
  });

  // Sidebar drawer (mobile)
  const sidebar = document.getElementById("sidebar");
  const overlay = document.querySelector(".sidebar-overlay");
  const navToggle = document.querySelector(".nav-toggle");

  function setDrawer(open) {
    sidebar.classList.toggle("open", open);
    overlay.hidden = !open;
    navToggle?.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("drawer-open", open);
  }
  navToggle?.addEventListener("click", () => setDrawer(!sidebar.classList.contains("open")));
  overlay?.addEventListener("click", () => setDrawer(false));
  sidebar.addEventListener("click", (e) => {
    if (e.target.closest("a[href^='#']")) setDrawer(false);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
  });

  // Reveal on scroll
  const revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealables.forEach((elm) => observer.observe(elm));
  } else {
    revealables.forEach((elm) => elm.classList.add("is-visible"));
  }

  // Highlight the nav link for the section in view
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = new Map(
    [...document.querySelectorAll('#nav-menu a[href^="#"]')].map((a) => [
      a.getAttribute("href").slice(1),
      a,
    ])
  );
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = navLinks.get(entry.target.id);
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }
});

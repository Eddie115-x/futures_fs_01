/* ============================================================
   Admin CMS — edits every piece of content the site displays.

   How it works (fully static, no server):
   - Loads the published content (js/content-data.js), overlaid
     with any draft saved in this browser (localStorage).
   - "Save" applies changes instantly to the site in THIS browser.
   - "Export content-data.js" downloads the file to commit to the
     repo — that's what publishes changes for every visitor.
   ============================================================ */

const CONTENT_KEY = "ao-cms-content";

/* ---------- Theme ---------- */
(function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
})();

/* ---------- State ---------- */
const clone = (obj) => JSON.parse(JSON.stringify(obj));

function loadDraft() {
  try {
    const raw = localStorage.getItem(CONTENT_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return clone(window.DEFAULT_CONTENT);
}

let state = loadDraft();
let dirty = false;
let activeTab = "general";

function markDirty() {
  dirty = true;
  document.getElementById("dirty-badge").hidden = false;
}

function clearDirty() {
  dirty = false;
  document.getElementById("dirty-badge").hidden = true;
}

/* ---------- Small UI helpers ---------- */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === "text") node.textContent = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    node.append(child);
  }
  return node;
}

let toastTimer;
function toast(message) {
  const node = document.getElementById("toast");
  node.textContent = message;
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (node.hidden = true), 2600);
}

function textField(label, value, onInput, opts = {}) {
  const input =
    opts.multiline || opts.code
      ? el("textarea", { class: opts.code ? "code" : null, rows: opts.rows || 4 })
      : el("input", { type: "text" });
  input.value = value ?? "";
  input.addEventListener("input", () => {
    onInput(input.value);
    markDirty();
  });
  const wrap = el("div", { class: "field" }, [el("label", { text: label }), input]);
  if (opts.hint) wrap.append(el("p", { class: "hint", text: opts.hint }));
  return wrap;
}

function selectField(label, value, options, onChange) {
  const select = el(
    "select",
    {},
    options.map(([val, text]) => el("option", { value: val, text }))
  );
  select.value = value;
  select.addEventListener("change", () => {
    onChange(select.value);
    markDirty();
  });
  return el("div", { class: "field" }, [el("label", { text: label }), select]);
}

function row(...fields) {
  return el("div", { class: "field-row" }, fields);
}

/**
 * Repeatable list editor. Renders each item in a card with
 * move-up / move-down / delete controls and an "add" button.
 */
function listEditor({ items, itemTitle, renderItem, makeNew, addLabel }) {
  const block = el("div", { class: "list-block" });
  items.forEach((item, i) => {
    const controls = el("div", { class: "list-item-controls" }, [
      el("button", {
        class: "mini-btn", type: "button", title: "Move up", text: "↑",
        ...(i === 0 ? { disabled: "" } : {}),
        onclick: () => { [items[i - 1], items[i]] = [items[i], items[i - 1]]; markDirty(); renderPanel(); },
      }),
      el("button", {
        class: "mini-btn", type: "button", title: "Move down", text: "↓",
        ...(i === items.length - 1 ? { disabled: "" } : {}),
        onclick: () => { [items[i + 1], items[i]] = [items[i], items[i + 1]]; markDirty(); renderPanel(); },
      }),
      el("button", {
        class: "mini-btn danger", type: "button", title: "Delete", text: "✕",
        onclick: () => {
          if (confirm("Delete this item?")) { items.splice(i, 1); markDirty(); renderPanel(); }
        },
      }),
    ]);
    block.append(
      el("div", { class: "list-item" }, [
        el("div", { class: "list-item-bar" }, [
          el("span", { class: "list-item-title", text: itemTitle(item, i) }),
          controls,
        ]),
        ...[].concat(renderItem(item, i)),
      ])
    );
  });
  const container = el("div", {}, [
    block,
    el("button", {
      class: "add-btn", type: "button", text: addLabel || "+ Add item",
      onclick: () => { items.push(makeNew()); markDirty(); renderPanel(); },
    }),
  ]);
  return container;
}

function panelHeader(title, note) {
  return [
    el("h2", { class: "panel-title", text: title }),
    el("p", { class: "panel-note", text: note }),
  ];
}

/* ---------- Tabs ---------- */
const TABS = [
  {
    id: "general",
    label: "General",
    render: () => [
      ...panelHeader("General", "Site identity, page metadata, and the footer line."),
      row(
        textField("Brand initials", state.brand.initials, (v) => (state.brand.initials = v)),
        textField("Brand name", state.brand.name, (v) => (state.brand.name = v))
      ),
      textField("Page title", state.meta.title, (v) => (state.meta.title = v)),
      textField("Meta description", state.meta.description, (v) => (state.meta.description = v), {
        multiline: true, rows: 3, hint: "Used by search engines and link previews.",
      }),
      textField("Footer — left", state.footer.left, (v) => (state.footer.left = v), {
        hint: "Use {year} to insert the current year automatically.",
      }),
      textField("Footer — right", state.footer.right, (v) => (state.footer.right = v)),
    ],
  },
  {
    id: "nav",
    label: "Navigation",
    render: () => [
      ...panelHeader("Navigation", "Sidebar links. Each links to a section of the page — reorder or rename freely."),
      listEditor({
        items: state.nav,
        itemTitle: (item) => `link · #${item.id}`,
        addLabel: "+ Add link",
        makeNew: () => ({ id: "about", label: "New link" }),
        renderItem: (item) =>
          row(
            selectField("Section", item.id, [
              ["about", "About"], ["skills", "Skills"], ["projects", "Projects"],
              ["experience", "Experience"], ["contact", "Contact"],
            ], (v) => (item.id = v)),
            textField("Label", item.label, (v) => (item.label = v))
          ),
      }),
    ],
  },
  {
    id: "socials",
    label: "Socials",
    render: () => [
      ...panelHeader("Social links", "Profile icons shown at the bottom of the sidebar."),
      listEditor({
        items: state.socials,
        itemTitle: (item) => item.type,
        addLabel: "+ Add social link",
        makeNew: () => ({ type: "website", label: "New link", href: "https://" }),
        renderItem: (item) => [
          row(
            selectField("Icon", item.type, [
              ["github", "GitHub"], ["email", "Email"], ["website", "Website"], ["linkedin", "LinkedIn"],
            ], (v) => (item.type = v)),
            textField("Label", item.label, (v) => (item.label = v))
          ),
          textField("URL", item.href, (v) => (item.href = v), {
            hint: "Use mailto:you@example.com for email links.",
          }),
        ],
      }),
    ],
  },
  {
    id: "hero",
    label: "Hero",
    render: () => [
      ...panelHeader("Hero", "The first thing visitors see."),
      textField("Eyebrow", state.hero.eyebrow, (v) => (state.hero.eyebrow = v)),
      textField("Heading", state.hero.heading, (v) => (state.hero.heading = v), { multiline: true, rows: 2 }),
      textField("Intro paragraph", state.hero.lede, (v) => (state.hero.lede = v), { multiline: true, rows: 4 }),
      el("h3", { class: "panel-title", text: "Buttons", style: "font-size:1rem;margin:1.4rem 0 .8rem" }),
      listEditor({
        items: state.hero.ctas,
        itemTitle: (item) => `button · ${item.style}`,
        addLabel: "+ Add button",
        makeNew: () => ({ label: "New button", href: "#contact", style: "ghost" }),
        renderItem: (item) =>
          row(
            textField("Label", item.label, (v) => (item.label = v)),
            textField("Link", item.href, (v) => (item.href = v)),
            selectField("Style", item.style, [["primary", "Primary"], ["ghost", "Ghost"]], (v) => (item.style = v))
          ),
      }),
      el("h3", { class: "panel-title", text: "Code card", style: "font-size:1rem;margin:1.4rem 0 .8rem" }),
      textField("Filename", state.hero.code.filename, (v) => (state.hero.code.filename = v)),
      textField("Code", state.hero.code.content, (v) => (state.hero.code.content = v), {
        code: true, rows: 8, hint: "Shown in the hero card on desktop. Strings and keywords are highlighted automatically.",
      }),
    ],
  },
  {
    id: "about",
    label: "About",
    render: () => [
      ...panelHeader("About", "Your story and the quick-facts panel."),
      row(
        textField("Section label", state.about.label, (v) => (state.about.label = v)),
        textField("Heading", state.about.heading, (v) => (state.about.heading = v))
      ),
      el("h3", { class: "panel-title", text: "Paragraphs", style: "font-size:1rem;margin:1.4rem 0 .8rem" }),
      listEditor({
        items: state.about.paragraphs,
        itemTitle: (_, i) => `paragraph ${i + 1}`,
        addLabel: "+ Add paragraph",
        makeNew: () => "New paragraph…",
        renderItem: (item, i) =>
          textField("Text", item, (v) => (state.about.paragraphs[i] = v), { multiline: true, rows: 4 }),
      }),
      el("h3", { class: "panel-title", text: "Quick facts", style: "font-size:1rem;margin:1.4rem 0 .8rem" }),
      listEditor({
        items: state.about.facts,
        itemTitle: (item) => item.label || "fact",
        addLabel: "+ Add fact",
        makeNew: () => ({ label: "Label", value: "Value" }),
        renderItem: (item) => [
          row(
            textField("Label", item.label, (v) => (item.label = v)),
            textField("Value", item.value, (v) => (item.value = v)),
            selectField("Green status dot", item.status ? "yes" : "no", [["no", "No"], ["yes", "Yes"]],
              (v) => (item.status = v === "yes"))
          ),
        ],
      }),
    ],
  },
  {
    id: "skills",
    label: "Skills",
    render: () => [
      ...panelHeader("Skills", "Grouped skill chips."),
      row(
        textField("Section label", state.skills.label, (v) => (state.skills.label = v)),
        textField("Heading", state.skills.heading, (v) => (state.skills.heading = v))
      ),
      listEditor({
        items: state.skills.groups,
        itemTitle: (item) => item.title || "group",
        addLabel: "+ Add group",
        makeNew: () => ({ title: "New group", items: [] }),
        renderItem: (item) => [
          textField("Group title", item.title, (v) => (item.title = v)),
          textField("Skills (comma-separated)", item.items.join(", "), (v) => {
            item.items = v.split(",").map((s) => s.trim()).filter(Boolean);
          }, { hint: "e.g. React, Next.js, TypeScript" }),
        ],
      }),
    ],
  },
  {
    id: "projects",
    label: "Projects",
    render: () => [
      ...panelHeader("Projects", "The project cards, including tags and GitHub links."),
      row(
        textField("Section label", state.projects.label, (v) => (state.projects.label = v)),
        textField("Heading", state.projects.heading, (v) => (state.projects.heading = v))
      ),
      textField("Subheading", state.projects.sub, (v) => (state.projects.sub = v)),
      row(
        textField("“See all” label", state.projects.moreLabel, (v) => (state.projects.moreLabel = v)),
        textField("“See all” link", state.projects.moreHref, (v) => (state.projects.moreHref = v), {
          hint: "Leave empty to hide the button.",
        })
      ),
      listEditor({
        items: state.projects.items,
        itemTitle: (item) => item.title || "project",
        addLabel: "+ Add project",
        makeNew: () => ({ title: "New project", description: "", icon: "code", tags: [], github: "" }),
        renderItem: (item) => [
          row(
            textField("Title", item.title, (v) => (item.title = v)),
            selectField("Icon", item.icon, [
              ["cart", "Shopping cart"], ["store", "Storefront"], ["doc", "Document"],
              ["phone", "Phone"], ["wave", "Waveform"], ["grid", "Grid"], ["code", "Code"],
            ], (v) => (item.icon = v))
          ),
          textField("Description", item.description, (v) => (item.description = v), { multiline: true, rows: 3 }),
          row(
            textField("Tags (comma-separated)", item.tags.join(", "), (v) => {
              item.tags = v.split(",").map((s) => s.trim()).filter(Boolean);
            }),
            textField("GitHub URL", item.github, (v) => (item.github = v), {
              hint: "Leave empty to hide the GitHub icon.",
            })
          ),
        ],
      }),
    ],
  },
  {
    id: "timeline",
    label: "Timeline",
    render: () => [
      ...panelHeader("Experience & Education", "The timeline entries, top to bottom."),
      row(
        textField("Section label", state.timeline.label, (v) => (state.timeline.label = v)),
        textField("Heading", state.timeline.heading, (v) => (state.timeline.heading = v))
      ),
      listEditor({
        items: state.timeline.items,
        itemTitle: (item) => item.meta || "entry",
        addLabel: "+ Add entry",
        makeNew: () => ({ meta: "Year", title: "New entry", description: "" }),
        renderItem: (item) => [
          row(
            textField("Period / badge", item.meta, (v) => (item.meta = v), { hint: "e.g. 2025 — Present" }),
            textField("Title", item.title, (v) => (item.title = v))
          ),
          textField("Description", item.description, (v) => (item.description = v), { multiline: true, rows: 3 }),
        ],
      }),
    ],
  },
  {
    id: "contact",
    label: "Contact",
    render: () => [
      ...panelHeader("Contact", "The closing call-to-action."),
      row(
        textField("Section label", state.contact.label, (v) => (state.contact.label = v)),
        textField("Heading", state.contact.heading, (v) => (state.contact.heading = v))
      ),
      textField("Subtext", state.contact.sub, (v) => (state.contact.sub = v), { multiline: true, rows: 3 }),
      listEditor({
        items: state.contact.actions,
        itemTitle: (item) => `button · ${item.style}`,
        addLabel: "+ Add button",
        makeNew: () => ({ label: "New button", href: "#", style: "ghost" }),
        renderItem: (item) =>
          row(
            textField("Label", item.label, (v) => (item.label = v)),
            textField("Link", item.href, (v) => (item.href = v)),
            selectField("Style", item.style, [["primary", "Primary"], ["ghost", "Ghost"]], (v) => (item.style = v))
          ),
      }),
    ],
  },
];

/* ---------- Render ---------- */
function renderTabs() {
  const list = document.getElementById("admin-tab-list");
  list.replaceChildren(
    ...TABS.map((tab) =>
      el("li", {}, [
        el("button", {
          class: `tab${tab.id === activeTab ? " active" : ""}`,
          type: "button",
          text: tab.label,
          onclick: () => { activeTab = tab.id; renderTabs(); renderPanel(); },
        }),
      ])
    )
  );
}

function renderPanel() {
  const panel = document.getElementById("admin-panel");
  const tab = TABS.find((t) => t.id === activeTab) || TABS[0];
  panel.replaceChildren(...tab.render());
}

/* ---------- Data actions ---------- */
function saveDraft() {
  localStorage.setItem(CONTENT_KEY, JSON.stringify(state));
  clearDirty();
  toast("Saved — the site now shows your changes in this browser.");
}

function download(filename, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = el("a", { href: url, download: filename });
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportDataFile() {
  const header =
    "/* ============================================================\n" +
    "   Site content — single source of truth.\n" +
    "   Edit via /admin.html, then export and replace this file to\n" +
    "   publish changes for everyone.\n" +
    "   ============================================================ */\n";
  download(
    "content-data.js",
    `${header}window.DEFAULT_CONTENT = ${JSON.stringify(state, null, 2)};\n`,
    "text/javascript"
  );
  toast("Exported — replace js/content-data.js in the repo to publish.");
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const required = ["meta", "brand", "nav", "socials", "hero", "about", "skills", "projects", "timeline", "contact", "footer"];
      const missing = required.filter((key) => !(key in data));
      if (missing.length) throw new Error(`Missing sections: ${missing.join(", ")}`);
      state = data;
      markDirty();
      renderPanel();
      toast("Imported — review, then Save to apply.");
    } catch (err) {
      alert(`Could not import this file: ${err.message}`);
    }
  };
  reader.readAsText(file);
}

function resetToPublished() {
  if (!confirm("Discard all local edits and return to the published content?")) return;
  localStorage.removeItem(CONTENT_KEY);
  state = clone(window.DEFAULT_CONTENT);
  clearDirty();
  renderPanel();
  toast("Reset to published content.");
}

/* ---------- Wire-up ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderTabs();
  renderPanel();

  document.getElementById("btn-save").addEventListener("click", saveDraft);
  document.getElementById("btn-preview").addEventListener("click", () => {
    if (dirty) saveDraft();
    window.open("index.html", "_blank");
  });
  document.getElementById("btn-export").addEventListener("click", () => {
    if (dirty) saveDraft();
    exportDataFile();
  });
  document.getElementById("btn-export-json").addEventListener("click", () => {
    download("content.json", JSON.stringify(state, null, 2), "application/json");
  });
  document.getElementById("import-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) importJson(file);
    e.target.value = "";
  });
  document.getElementById("btn-reset").addEventListener("click", resetToPublished);

  document.querySelector(".admin-header .theme-toggle").addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  window.addEventListener("beforeunload", (e) => {
    if (dirty) e.preventDefault();
  });

  // Ctrl/Cmd+S saves
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "s") {
      e.preventDefault();
      saveDraft();
    }
  });
});

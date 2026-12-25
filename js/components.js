/* ===== Shared components + renderers. Pages only hold <div data-render="name"> hooks ===== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const ph = (n, cls = "") => `<div class="ph ${cls}">${icon(n)}</div>`; /* swap for <img src="..."> when real photos exist */
const anim = (a, d = 0) => `data-anim="${a}" data-delay="${d}"`;
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || "";
const slug = () => new URLSearchParams(location.search).get("slug");
const machineImage = (m, cls = "") => m.img
  ? `<div class="ph ${cls}"><img src="${m.img}" alt="${m.name}"></div>`
  : ph(m.icon, cls);

const logo = () => `<a class="logo" href="index.html" aria-label="${SITE.full}"><img src="assets/img/logo.webp" alt="${SITE.full}" width="2000" height="189"></a>`;

const iconBox = (b, i = 0) => `<div class="iconbox" ${anim("fadeInUp", i * 100)}>
  <div class="ico">${icon(b.icon)}</div><div><h4>${b.title}</h4><p>${b.text}</p></div></div>`;

const catCard = (c, i = 0) => `<article class="card" ${anim("fadeInUp", (i % 3) * 150)}>
  <div class="card-top">${icon(c.icon)}<div><h3>${c.name}</h3><p>${c.text}</p></div></div>
  ${ph(c.icon)}
  <div class="card-body"><p>${MACHINES.filter((m) => m.cat === c.id).length} machine models available. Configured to your capacity and product.</p>
  <a class="btn" href="machines.html?cat=${c.id}">Learn More</a></div></article>`;

const machineCard = (m, i = 0) => `<article class="card featured-card" data-cat="${m.cat}" ${anim("fadeInUp", (i % 3) * 150)}>
  ${machineImage(m)}
  <div class="card-body"><span class="tag">${m.series || catName(m.cat)}</span><h3>${m.name}</h3>
  <p>${m.short}</p><div class="cap">Capacity: <b>${m.capacity}</b></div>
  <a class="btn" href="machine.html?slug=${m.slug}">View Details</a></div></article>`;

const R = {
  topbar: () => `<div class="topbar"><div class="container">
    <ul><li>${icon("pin")}${SITE.address}</li></ul>
    <ul><li>${icon("mail")}<a href="mailto:${SITE.email}">${SITE.email}</a></li><li>${icon("phone")}<a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a></li></ul></div></div>`,

  header() {
    const page = location.pathname.split("/").pop() || "index.html";
    const cur = page === "machine.html" ? "machines.html" : page;
    const items = NAV.map((n) => `<li class="${n.sub ? "has-sub" : ""}"><a class="nl ${n.href === cur ? "active" : ""}" href="${n.href}">${n.label}</a>
      ${n.sub ? `<div class="sub">${CATEGORIES.map((c) => `<a href="machines.html?cat=${c.id}">${c.name}</a>`).join("")}</div>` : ""}</li>`).join("");
    return `${R.topbar()}<header class="header"><div class="container">${logo()}
      <button class="menu-toggle" aria-label="Menu">${icon("menu")}</button>
      <nav class="nav"><ul class="menu">${items}</ul></nav>
      <a class="btn nav-cta" href="contact.html">Get a Quote</a></div></header>`;
  },

  footer: () => `<footer class="footer"><div class="container">
    <div class="top">
      <div>${logo()}<p>${SITE.tagline}</p>
        <div class="social"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="X">X</a><a href="#" aria-label="YouTube">▶</a></div></div>
      <div><h5>Machines</h5><ul>${CATEGORIES.slice(0, 5).map((c) => `<li><a href="machines.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h5>Company</h5><ul><li><a href="about.html">About us</a></li><li><a href="machines.html">All Machines</a></li><li><a href="contact.html">Contact us</a></li><li><a href="contact.html#faq">FAQ</a></li></ul></div>
      <div><h5>Stay Updated</h5><p>Get machine updates and offers from ${SITE.name}.</p>
        <form class="nl-form" data-validate novalidate>
          <div class="field"><input name="name" placeholder="Name" required></div>
          <div class="field"><input name="email" type="email" placeholder="Email" required></div>
          <button class="btn" type="submit">Subscribe</button></form></div>
    </div>
    <div class="bottom"><span>Copyright ©${new Date().getFullYear()} ${SITE.full}. All rights reserved.</span>
      <ul><li><a href="#">Term of use</a></li><li><a href="#">Privacy policy</a></li></ul></div></div></footer>
    <button class="back-to-top" type="button" aria-label="Back to top" title="Back to top" hidden>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6" /></svg>
    </button>`,

  help: () => `<section class="help"><div class="container"><div ${anim("fadeInLeft")}><span class="kicker">Need help?</span>
    <h3>Planning a new biscuit line or upgrading an old one? Talk to our engineers.</h3></div>
    <a class="btn btn-outline" href="contact.html" ${anim("fadeInRight")}>Contact us ${icon("arrow")}</a></div></section>`,

  banner(el) {
    const d = el.dataset, crumbs = d.crumb ? `<a href="${d.crumbHref}">${d.crumb}</a><span>/</span>` : "";
    return `<div class="container"><h1 ${anim("fadeInUp")}>${d.title}</h1>
      <div class="crumbs" ${anim("fadeInUp", 150)}><a href="index.html">Home</a><span>/</span>${crumbs}<span>${d.current || d.title}</span></div></div>`;
  },

  why: () => `<div class="container"><div class="sec-head" ${anim("fadeInUp")}><span class="kicker">Why choose us</span>
    <h2>Machines built to run every shift</h2><p>Reliable engineering, honest service and support that continues long after installation.</p></div>
    <div class="grid-3">${WHY.map(iconBox).join("")}</div></div>`,

  values: () => `<div class="container"><div class="grid-3">${VALUES.map(iconBox).join("")}</div></div>`,

  categories: () => `<div class="container"><div class="sec-head" ${anim("fadeInUp")}><span class="kicker">Our machines</span>
    <h2>Featured Products</h2>
    <p>Explore our key biscuit production machines, engineered for consistent performance and efficient production.</p></div>
    <div class="cards">${MACHINES.slice(0, 6).map(machineCard).join("")}</div></div>`,

  machines: () => `<div class="container"><div class="filterbar" ${anim("fadeIn")}>
    <div class="filters" role="tablist" aria-label="Filter machines">
      <button class="active" role="tab" data-filter="all">All<span class="n">${MACHINES.length}</span></button>
      ${CATEGORIES.map((c) => `<button role="tab" data-filter="${c.id}">${c.name}<span class="n">${MACHINES.filter((m) => m.cat === c.id).length}</span></button>`).join("")}
    </div><span class="result-count" aria-live="polite"></span></div>
    <div class="cards" id="machine-grid">${MACHINES.map(machineCard).join("")}</div><p class="empty" hidden>No machines in this category yet.</p></div>`,

  stats(el) {
    const t = el.dataset.title || "Biscuit manufacturers rely on " + SITE.name + " for their production line needs.";
    return `<div class="container"><div ${anim("fadeInUp")}><span class="big-num"><span data-count="${COUNTERS[0].n}" data-suffix="+">0</span>
      <svg viewBox="0 0 200 16" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M2 10C40 3 100 2 198 6"/></svg></span>
      <h2>${t}</h2><p>We utilize manufacturing expertise and engineering skills to offer machinery that helps biscuit
manufacturers achieve efficient, scalable, and reliable production operations.</p></div>
      <div class="counters">${COUNTERS.map((c, i) => `<div class="counter" ${anim("fadeInUp", i * 200)}><b><span data-count="${c.n}" data-suffix="${c.suffix}">0</span></b><span>${c.label}</span></div>`).join("")}</div></div>`;
  },

  clients: () => `<div class="container clients"><h2 ${anim("fadeInUp")}>Trusted by bakeries and biscuit brands of all sizes.</h2><div class="rule"></div>
    <div class="logos">${CLIENTS.map((c, i) => `<span ${anim("fadeIn", i * 100)}><i></i>${c}</span>`).join("")}</div></div>`,

  faq: () => `<div class="faq">${FAQS.map((f, i) => `<details ${anim("fadeInUp", i * 80)}><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}</div>`,

  process: () => `<ol class="steps">${PROCESS.map((p) => `<li><div><h4>${p.title}</h4><p>${p.text}</p></div></li>`).join("")}</ol>`,

  split(el) {
    const d = el.dataset, list = d.list ? `<ul class="checks">${d.list.split("|").map((x) => `<li>${icon("check")}${x}</li>`).join("")}</ul>` : "";
    const body = d.process !== undefined ? R.process() : "";
    const image = d.image
      ? `<img src="${d.image}" alt="${d.alt || d.kicker || ""}">`
      : ph(d.icon || "factory");
    el.classList.toggle("rev", d.rev !== undefined);
    return `<div class="container"><div class="split ${d.rev !== undefined ? "rev" : ""}">
      <div class="split-img slant ${d.image ? "photo" : ""}" ${anim(d.rev !== undefined ? "fadeInRight" : "fadeInLeft")}>${image}</div>
      <div ${anim(d.rev !== undefined ? "fadeInLeft" : "fadeInRight")}><span class="kicker">${d.kicker || d.alpha}</span><h2>${d.title}</h2><p>${d.text}</p>${list}${body}
      ${d.btn ? `<a class="btn" href="${d.href}">${d.btn}</a>` : ""}</div></div></div>`;
  },

  contactCards: () => `<div class="container"><div class="info-cards">${[
    ["pin", "Our Factory", SITE.address], ["phone", "Call Us", SITE.phone], ["mail", "Email Us", SITE.email], ["clock", "Working Hours", SITE.hours],
  ].map(([i, t, x], n) => `<div class="info-card" ${anim("fadeInUp", n * 120)}><div class="ico">${icon(i)}</div><h4>${t}</h4><p>${x}</p></div>`).join("")}</div></div>`,

  contactForm() {
    const pre = new URLSearchParams(location.search).get("machine");
    return `<div class="container"><div class="contact-grid">
      <div ${anim("fadeInLeft")}><span class="kicker">Request a quote</span><h2>Tell us about your production requirement</h2>
        <p>Share your product, capacity and timeline. Our team replies within one working day.</p>
        <form class="form" data-validate novalidate>
          <div class="field"><label>Your name *</label><input name="name" required><span class="msg">Please enter your name</span></div>
          <div class="field"><label>Company</label><input name="company"></div>
          <div class="field"><label>Phone *</label><input name="phone" type="tel" required pattern="[0-9+\\-\\s]{8,}"><span class="msg">Enter a valid phone number</span></div>
          <div class="field"><label>Email *</label><input name="email" type="email" required><span class="msg">Enter a valid email</span></div>
          <div class="field full"><label>Machine of interest</label><select name="machine"><option value="">Select a machine (optional)</option>
            <option value="Complete biscuit plant">Complete biscuit plant</option>
            ${MACHINES.map((m) => `<option value="${m.slug}" ${m.slug === pre ? "selected" : ""}>${m.name}</option>`).join("")}</select></div>
          <div class="field full"><label>Message *</label><textarea name="message" required></textarea><span class="msg">Please add a short message</span></div>
          <div class="full"><button class="btn" type="submit">Send Enquiry ${icon("arrow")}</button></div>
          <div class="form-ok full">Thank you! Your enquiry has been recorded. We will get back to you shortly.</div></form></div>
      <div class="map" ${anim("fadeInRight")}><iframe title="Location map" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed"></iframe></div></div></div>`;
  },

  detail(el) {
    const m = MACHINES.find((x) => x.slug === slug());
    if (!m) return `<div class="container center"><h2>Machine not found</h2><p>The machine you are looking for does not exist.</p><a class="btn" href="machines.html">View all machines</a></div>`;
    document.title = `${m.name} – ${SITE.full}`;
    const b = $('[data-render="banner"]'); b.dataset.title = m.name; b.dataset.current = m.name;
    return `<div class="container"><div class="detail">
      <div class="gallery" ${anim("fadeInLeft")}>${machineImage(m, "main")}
        <div class="thumbs">${[0, 1, 2, 3].map((i) => `<button class="${i ? "" : "active"}" aria-label="View ${i + 1}">${machineImage(m)}</button>`).join("")}</div></div>
      <div ${anim("fadeInRight")}><div class="meta"><span class="tag">${m.series || catName(m.cat)}</span></div>
        <h1>${m.name}</h1><div class="cap">Capacity: <b>${m.capacity}</b></div><p>${m.desc}</p>
        <h4>Key features</h4><ul class="checks">${m.features.map((f) => `<li>${icon("check")}${f}</li>`).join("")}</ul>
        <div class="actions"><a class="btn" href="contact.html?machine=${m.slug}">Request a Quote</a><a class="btn btn-dark" href="tel:${SITE.phone.replace(/\s/g, "")}">Call ${SITE.phone}</a></div></div></div>
      <div class="two-col" style="margin-top:80px">
        <div ${anim("fadeInUp")}><h3>Technical specifications</h3><table class="spec-table">${Object.entries(m.specs).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table></div>
        <div ${anim("fadeInUp", 150)}><h3>Applications</h3><div class="pills">${m.apps.map((a) => `<span>${a}</span>`).join("")}</div>
          <p style="margin-top:24px">Specifications can be customised. Contact us with your product and capacity and we will confirm the right configuration.</p></div></div></div>`;
  },

  related(el) {
    const m = MACHINES.find((x) => x.slug === slug());
    if (!m) { el.hidden = true; return ""; }
    const list = MACHINES.filter((x) => x.cat === m.cat && x.slug !== m.slug).concat(MACHINES.filter((x) => x.cat !== m.cat)).slice(0, 3);
    return `<div class="container"><div class="sec-head"><span class="kicker">More machines</span><h2>Related machines</h2></div>
      <div class="cards">${list.map(machineCard).join("")}</div></div>`;
  },
};

/* Static-HTML icon hooks: <i data-ico="layers"></i> */
const inlineIcons = () => $$("[data-ico]").forEach((el) => { el.outerHTML = icon(el.dataset.ico); });

/* Render in order (detail runs before banner so it can set the title) */
["header", "footer", "help", "why", "values", "categories", "machines", "stats", "clients", "faq", "split", "contactCards", "contactForm", "detail", "related", "banner"].forEach((name) => {
  const key = name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
  $$(`[data-render="${key}"]`).forEach((el) => {
    if (el.dataset.rendered) return;
    el.innerHTML = R[name](el);
    el.dataset.rendered = "1";
  });
});

inlineIcons();

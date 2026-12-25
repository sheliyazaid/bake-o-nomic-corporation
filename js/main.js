/* ===== Behaviours: menu, scroll animations, counters, filters, gallery, forms ===== */

/* Mobile menu */
(() => {
  const btn = $(".menu-toggle"), nav = $(".nav");
  if (!btn) return;
  btn.addEventListener("click", () => nav.classList.toggle("open"));
  $$(".has-sub > a").forEach((a) => a.addEventListener("click", (e) => {
    if (innerWidth <= 767 && !a.parentElement.classList.contains("open")) { e.preventDefault(); a.parentElement.classList.add("open"); }
  }));
})();

/* Reveal animations (fadeInUp / fadeInLeft / fadeInRight / fadeIn / bounceIn) */
(() => {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.style.animationDelay = (el.dataset.delay || 0) + "ms";
    el.classList.add("in");
    io.unobserve(el);
  }), { threshold: 0.15 });
  $$("[data-anim]").forEach((el) => io.observe(el));
})();

/* Back to top */
(() => {
  const btn = $(".back-to-top");
  if (!btn) return;
  const updateVisibility = () => { btn.hidden = window.scrollY < 320; };
  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();

/* Count-up numbers */
(() => {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 2000;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1), v = Math.floor(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString("en-US") + (p === 1 ? suf : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    io.unobserve(el);
  }), { threshold: 0.5 });
  $$("[data-count]").forEach((el) => io.observe(el));
})();

/* Machine category filter (supports ?cat=) */
(() => {
  const grid = $("#machine-grid");
  if (!grid) return;
  const btns = $$("[data-filter]"), empty = $(".empty"), count = $(".result-count");
  const apply = (f, scroll) => {
    let n = 0;
    $$(".card", grid).forEach((c) => { const show = f === "all" || c.dataset.cat === f; c.hidden = !show; n += show; });
    btns.forEach((b) => b.classList.toggle("active", b.dataset.filter === f));
    empty.hidden = n > 0;
    count.textContent = `Showing ${n} machine${n === 1 ? "" : "s"}`;
    const on = btns.find((x) => x.dataset.filter === f);
    if (on && scroll) on.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };
  btns.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter, true)));
  apply("all");
  const q = new URLSearchParams(location.search).get("cat");
  if (q && CATEGORIES.some((c) => c.id === q)) apply(q);
})();

/* Detail gallery thumbs */
$$(".thumbs button").forEach((b, i, all) => b.addEventListener("click", () => {
  all.forEach((x) => x.classList.toggle("active", x === b));
  $(".gallery .main").style.filter = `hue-rotate(${i * 25}deg)`; /* demo; swap main <img> src when real photos exist */
}));

/* Form validation (contact + newsletter) */
$$("form[data-validate]").forEach((form) => form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  $$("input, select, textarea", form).forEach((f) => {
    const box = f.closest(".field"); if (!box) return;
    const bad = !f.checkValidity();
    box.classList.toggle("err", bad); if (bad) ok = false;
  });
  if (!ok) return;
  const msg = $(".form-ok", form);
  if (msg) msg.classList.add("show"); else form.innerHTML = '<p style="grid-column:1/-1">Thank you for subscribing!</p>';
  form.reset();
  /* TODO: connect to a form service (e.g. Formspree) to receive these enquiries by email */
}));

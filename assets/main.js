(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Age stays correct even if the page was built long ago
  $$("[data-age]").forEach((el) => {
    const b = new Date(el.dataset.age), n = new Date();
    let a = n.getFullYear() - b.getFullYear();
    if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--;
    el.textContent = a;
  });

  // Gentle fade-in on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$(".reveal").forEach((el) => io.observe(el));

  // Nav border, active section, stage settling
  const nav = $(".nav");
  const stage = $(".stage");
  const navLinks = $$(".nav__links a");
  const sections = navLinks.map((a) => $(a.getAttribute("href")));
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    nav?.classList.toggle("is-scrolled", y > 8);
    if (stage && !reduced) {
      const r = stage.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      stage.style.setProperty("--p", p.toFixed(3));
    }
    let cur = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < vh * 0.4) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle("is-active", i === cur));
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  if (reduced) return;

  // Small tile illustrations: run only while visible
  const loops = new Map();
  const whenVisible = (el, start) => {
    if (!el) return;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !loops.has(el)) loops.set(el, start());
      else if (!e.isIntersecting && loops.has(el)) { clearInterval(loops.get(el)); loops.delete(el); }
    }).observe(el);
  };

  const ch = $(".v-ch__x");
  whenVisible(ch, () => { let s = 0; return setInterval(() => { s = (s + 1) % 3; ch.dataset.shape = s; }, 2400); });

  const deck = $(".v-sd__deck");
  whenVisible(deck, () => {
    const w = $("[data-w]", deck), l = $("[data-l]", deck);
    return setInterval(() => {
      const win = Math.random() > 0.4;
      const key = $(`[data-key="${win ? "win" : "loss"}"]`, deck);
      key.classList.add("pressed");
      setTimeout(() => key.classList.remove("pressed"), 350);
      const el = win ? w : l;
      el.textContent = (+el.textContent + 1) % 100;
    }, 2200);
  });
})();

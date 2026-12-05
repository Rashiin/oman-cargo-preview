(function () {
  const fa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const toEn = (s) => String(s).replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));

  // mobile menu
  const mb = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  if (mb) mb.addEventListener("click", () => nav.classList.toggle("open"));

  // language switch (design preview only)
  document.querySelectorAll(".langs button").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.classList.contains("on")) return;
      alert("نسخه انگلیسی و عربی در مرحله سوم پیاده‌سازی می‌شود.");
    })
  );

  // tracking forms -> track page
  document.querySelectorAll("form.track-box").forEach((f) =>
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = toEn(f.querySelector("input").value.trim()) || "SH-1405-0231";
      location.href = "track.html?code=" + encodeURIComponent(v.toUpperCase());
    })
  );

  // price inquiry: no formula, the request goes to the admin panel and an expert calls back
  const inq = document.getElementById("inquiry-form");
  if (inq) {
    inq.addEventListener("submit", (e) => {
      e.preventDefault();
      const dest = inq.querySelector('input[name="dest"]:checked').value;
      const msg = inq.querySelector(".ok-msg");
      msg.textContent = `درخواست استعلام ارسال به ${dest} ثبت شد. کارشناسان شاهدی به‌زودی با شما تماس خواهند گرفت.`;
      msg.classList.add("show");
    });
  }

  // country cards highlight their destination on the Gulf map
  const gmap = document.getElementById("gulf-map");
  if (gmap) {
    const cards = document.querySelectorAll(".ccard");
    const set = (c) => {
      gmap.querySelectorAll("[data-c]").forEach((el) => el.classList.toggle("on", el.dataset.c === c));
      cards.forEach((k) => k.classList.toggle("on", k.dataset.c === c));
    };
    cards.forEach((k) => k.addEventListener("pointerenter", () => set(k.dataset.c)));
    let i = 0; const order = ["om", "ae", "qa", "sa"];
    set("om");
    const auto = setInterval(() => set(order[++i % 4]), 2600);
    cards.forEach((k) => k.addEventListener("pointerenter", () => clearInterval(auto), { once: true }));
  }

  // header background on scroll
  const top = document.querySelector(".top");
  const onScroll = () => top && top.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // reveal on scroll + counters
  const count = (el) => {
    const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = fa(v) + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(count);
    if (e.target.matches("[data-count]")) count(e.target);
    io.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll(".rv, .stats, .why .card").forEach((el) => io.observe(el));

  // spotlight that follows the cursor on cards
  document.querySelectorAll(".card").forEach((c) =>
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    })
  );

  // journey: ship moves with scroll
  const jt = document.querySelector(".journey-track");
  if (jt) {
    const steps = jt.querySelectorAll(".step");
    const upd = () => {
      const r = jt.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.6)));
      jt.style.setProperty("--p", (p * 100).toFixed(1) + "%");
      steps.forEach((s, i) => s.classList.toggle("on", p >= i / (steps.length - 1) - 0.01));
    };
    addEventListener("scroll", upd, { passive: true }); upd();
  }

  // tracking page
  const code = document.getElementById("t-code");
  if (code) {
    const q = new URLSearchParams(location.search).get("code");
    if (q) code.textContent = q;
  }
})();

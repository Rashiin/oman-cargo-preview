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

  // calculator
  const calc = document.getElementById("calc");
  if (calc) {
    const name = calc.querySelector("#c-name"), phone = calc.querySelector("#c-phone");
    const box = calc.querySelector(".locked"), res = calc.querySelector(".result");
    const omanOnly = calc.querySelectorAll(".oman-only"), waBox = calc.querySelector(".wa-only");
    const check = () => {
      const ok = name.value.trim().length > 2 && toEn(phone.value).replace(/\D/g, "").length >= 8;
      box.classList.toggle("is-locked", !ok);
    };
    name.addEventListener("input", check); phone.addEventListener("input", check);
    const dest = () => calc.querySelector('input[name="dest"]:checked').value;
    calc.querySelectorAll('input[name="dest"]').forEach((r) =>
      r.addEventListener("change", () => {
        const om = dest() === "om";
        omanOnly.forEach((el) => (el.style.display = om ? "" : "none"));
        waBox.style.display = om ? "none" : "";
        res.classList.remove("show");
      })
    );
    calc.addEventListener("submit", (e) => {
      e.preventDefault();
      if (box.classList.contains("is-locked")) { name.focus(); return; }
      const kg = parseFloat(toEn(calc.querySelector("#c-kg").value)) || 0;
      const cbm = parseFloat(toEn(calc.querySelector("#c-cbm").value)) || 0;
      const food = calc.querySelector("#c-kind").value === "food";
      // placeholder formula until the client sends real tariffs
      const base = Math.max(kg * (food ? 95000 : 85000), cbm * 16000000, 1500000);
      const lo = Math.round(base / 100000) * 100000, hi = Math.round((base * 1.15) / 100000) * 100000;
      res.querySelector(".price").textContent = `${fa(lo.toLocaleString("en"))} تا ${fa(hi.toLocaleString("en"))} تومان`;
      res.classList.add("show");
    });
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

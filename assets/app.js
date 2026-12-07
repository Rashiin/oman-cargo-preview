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

  // The static preview on GitHub Pages has no server; there the forms keep their demo behaviour.
  const LIVE = !/github\.io$/.test(location.hostname) && location.protocol !== "file:";

  // price inquiry: saved to the admin panel, the manager's line gets an SMS
  const inq = document.getElementById("inquiry-form");
  if (inq) {
    inq.addEventListener("submit", async (e) => {
      e.preventDefault();
      const v = (id) => (inq.querySelector("#" + id) || {}).value || "";
      const destEl = inq.querySelector('input[name="dest"]:checked');
      const prod = inq.querySelector("#q-product");
      const opt = prod && prod.selectedOptions[0];
      const group = opt && opt.parentElement && opt.parentElement.tagName === "OPTGROUP" ? opt.parentElement.label : "";
      const msg = inq.querySelector(".ok-msg"), btn = inq.querySelector("button");
      const body = {
        name: v("q-name"), phone: v("q-phone"), destination: destEl ? destEl.value : "",
        product: opt && opt.value && opt.value !== "other" ? opt.textContent : (opt && opt.value === "other" ? "سایر" : ""),
        category: group, weight: v("q-kg"), volume: v("q-cbm"), value: v("q-val"),
        currency: v("q-cur") === "ریال عمان" ? "OMR" : "IRT", note: v("q-note"), website: v("q-website"),
      };
      const done = () => {
        msg.style.background = ""; msg.style.color = "";
        msg.textContent = `درخواست استعلام ارسال به ${body.destination} ثبت شد. کارشناسان شاهدی به‌زودی با شما تماس خواهند گرفت.`;
        msg.classList.add("show");
      };
      if (!LIVE) return done();
      btn.disabled = true;
      try {
        const r = await fetch("/api/inquiries", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.ok) { done(); inq.reset(); }
        else { msg.textContent = j.error || "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید."; msg.style.background = "#fde8e8"; msg.style.color = "#9b1c1c"; msg.classList.add("show"); }
      } catch {
        msg.textContent = "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید."; msg.style.background = "#fde8e8"; msg.style.color = "#9b1c1c"; msg.classList.add("show");
      } finally { btn.disabled = false; }
    });
  }

  // departures ticker: upcoming containers from the system; the daily ship line always stays
  const tick = document.querySelector(".ticker .track");
  if (tick && LIVE) {
    fetch("/api/departures").then((r) => r.json()).then((j) => {
      if (!j.ok || !j.items.length) return;
      const fd = (d) => new Date(d).toLocaleDateString("fa-IR", { day: "numeric", month: "long", timeZone: "Asia/Tehran" });
      const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
      const items = j.items.map((x) => `<div class="dep"><b>${esc(x.route)}</b><i>${esc(x.kind)}</i><small>حرکت: ${fd(x.date)}</small></div>`);
      items.push('<div class="dep"><b>از هر جای ایران ← جاسک ← سویق</b><i>کانتینری</i><small>حرکت کشتی: هر روز</small></div>');
      let html = items.join("");
      while (html.length < 1500) html += items.join(""); // long enough for a seamless loop
      tick.innerHTML = html + html;
    }).catch(() => {});
  }

  // tracking page: real data from /api/track
  const tCard = document.getElementById("t-card");
  const tCode = new URLSearchParams(location.search).get("code");
  if (tCard && tCode && LIVE) {
    fetch("/api/track?code=" + encodeURIComponent(tCode)).then((r) => r.json()).then((j) => {
      const err = document.getElementById("t-err");
      if (!j.ok) { tCard.hidden = true; err.hidden = false; err.textContent = j.error || "محموله‌ای با این کد پیدا نشد."; return; }
      const set = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
      set("t-code", j.code);
      document.querySelector("#t-status span").textContent = j.statusLabel;
      set("t-route", j.route.length ? j.route.join(" ← ") : j.destination);
      set("t-container", j.container || "—");
      set("t-packages", fa(j.packages) + " بسته");
      const fd = (d) => new Date(d).toLocaleDateString("fa-IR", { day: "numeric", month: "long", timeZone: "Asia/Tehran" });
      set("t-eta", j.eta ? fd(j.eta.from) + " تا " + fd(j.eta.to) : "پس از حرکت کانتینر اعلام می‌شود");
      document.getElementById("t-prog").style.width = j.progress + "%";
      document.getElementById("t-steps").innerHTML = j.steps.map((s) =>
        `<li class="${s.state}"><span class="d">${s.state === "done" ? "✓" : ""}</span><b>${s.label}</b><span>${s.at ? new Date(s.at).toLocaleDateString("fa-IR", { dateStyle: "medium", timeZone: "Asia/Tehran" }) : s.state === "now" ? "در حال انجام" : "در انتظار"}</span></li>`
      ).join("");
    }).catch(() => {});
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

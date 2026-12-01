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

  // tracking page
  const code = document.getElementById("t-code");
  if (code) {
    const q = new URLSearchParams(location.search).get("code");
    if (q) code.textContent = q;
  }
})();

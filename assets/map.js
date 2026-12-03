// Stylized map of Iran and the Persian Gulf. Projection: x = (lon-44)*50, y = (39.5-lat)*50
(function () {
  const P = (lon, lat) => [Math.round((lon - 44) * 50), Math.round((39.5 - lat) * 50)];
  const poly = (pts) => "M" + pts.map((p) => P(p[0], p[1]).join(",")).join(" L") + " Z";

  const IRAN = [[44,39.4],[46.5,38.9],[48,38.4],[48.9,38.4],[48.9,37.6],[49.5,37.5],[51,36.8],[53.9,36.9],[54.7,37.4],[56.2,37.9],[57.4,37.9],[59.3,37.5],[60.4,36.6],[61.2,36.6],[61,35.6],[60.7,34.3],[60.9,33.5],[60.6,33],[60.9,32],[61.7,31.4],[61.8,30.8],[61,29.8],[60.9,29],[61.6,28],[62,27.3],[62,26],[61.6,25.2],[60.5,25.3],[59.4,25.4],[58.5,25.6],[57.8,25.7],[57.3,26.4],[57.1,26.6],[56.3,27.2],[55.5,26.7],[54.5,26.5],[53.5,26.8],[52.5,27.4],[51.5,27.9],[50.8,28.9],[50.3,29.9],[49.5,30],[48.9,30.4],[48,30],[47.7,31],[47.4,32.4],[46.1,33],[45.4,33.9],[45.6,34.6],[46,35.1],[45.4,35.9],[44.8,37.2],[44.2,37.9],[44.4,38.3]];
  const ARABIA = [[48,30],[48,29.3],[48.6,28],[49.6,26.9],[50.2,26.2],[50.8,25.6],[50.8,24.8],[51.3,26.1],[51.6,25.3],[51.6,24.6],[52.6,24.2],[54.4,24.4],[55.3,25.3],[56,25.9],[56.3,26.4],[56.4,25.6],[56.3,25],[56.7,24.4],[57.4,23.9],[58.6,23.6],[59.8,22.5],[60,22],[44,22],[44,39.4],[44.4,38.3],[44.2,37.9],[44.8,37.2],[45.4,35.9],[46,35.1],[45.6,34.6],[45.4,33.9],[46.1,33],[47.4,32.4],[47.7,31]];

  const pts = {
    tehran: { ll: [51.39, 35.69], fa: "تهران" },
    mashhad: { ll: [59.6, 36.3], fa: "مشهد" },
    tabriz: { ll: [46.29, 38.08], fa: "تبریز" },
    isfahan: { ll: [51.67, 32.65], fa: "اصفهان" },
    shiraz: { ll: [52.53, 29.59], fa: "شیراز" },
    ahvaz: { ll: [48.67, 31.32], fa: "اهواز" },
    lorestan: { ll: [48.36, 33.49], fa: "لرستان" },
    yazd: { ll: [54.36, 31.9], fa: "یزد" },
    kerman: { ll: [57.08, 30.28], fa: "کرمان" },
    arak: { ll: [49.69, 34.09], fa: "اراک" },
    qom: { ll: [50.88, 34.64], fa: "قم" },
    jask: { ll: [57.77, 25.64], fa: "بندر جاسک", port: 1 },
    suwaiq: { ll: [57.44, 23.85], fa: "بندر سویق", port: 1 },
    sq: { ll: [58.57, 23.62], fa: "بندر سلطان قابوس", port: 1 },
    muscat: { ll: [58.4, 23.59], fa: "مسقط" },
    dayyer: { ll: [51.94, 27.84], fa: "بندر دیر", port: 1 },
    ruwais: { ll: [51.21, 26.14], fa: "بندر الرویس", port: 1 },
    dubai: { ll: [55.3, 25.2], fa: "دبی" },
    doha: { ll: [51.53, 25.29], fa: "دوحه" },
    riyadh: { ll: [46.72, 24.69], fa: "ریاض" },
  };
  Object.values(pts).forEach((p) => ([p.x, p.y] = P(p.ll[0], p.ll[1])));

  const curve = (a, b, bend) => {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y;
    return `M${a.x},${a.y} Q${mx - dy * bend},${my + dx * bend} ${b.x},${b.y}`;
  };
  const label = (p, dx, dy, anchor, cls = "") =>
    `<text class="${cls}" x="${p.x + dx}" y="${p.y + dy}" text-anchor="${anchor}">${p.fa}</text>`;
  const pin = (p, cls = "") =>
    `<g class="port ${cls}"><circle class="ring" cx="${p.x}" cy="${p.y}" r="6"/><circle class="dot" cx="${p.x}" cy="${p.y}" r="6"/></g>`;

  const base = (extra, vb = "0 0 900 875") => `<svg viewBox="${vb}" role="img" aria-label="نقشه مسیرهای حمل کالا از ایران به کشورهای حوزه خلیج فارس">
    <path class="land" d="${poly(ARABIA)}"/>
    <path class="land ir" d="${poly(IRAN)}"/>
    <text class="country" x="${vb === "0 0 900 875" ? 470 : 470}" y="${vb === "0 0 900 875" ? 300 : 540}">ایران</text>
    <text class="country" x="180" y="820">عربستان</text>
    <text class="sea" x="250" y="640">خلیج فارس</text>
    <text class="country sm" x="368" y="735">قطر</text>
    <text class="sea" x="760" y="770">دریای عمان</text>
    ${extra}</svg>`;

  // mode 1: operating routes. land: inland cities -> Jask, sea: Jask -> Suwaiq / Sultan Qaboos
  function routes(opts = {}) {
    const only = opts.only; // e.g. "shiraz" to highlight one origin
    let r = "", s = "", i = 0;
    const add = (a, b, bend, cls, dur) => {
      const id = "rt" + Math.random().toString(36).slice(2, 7);
      r += `<path id="${id}" class="route ${cls}" d="${curve(pts[a], pts[b], bend)}"/>`;
      if (!cls.includes("dim")) s += `<circle r="7" class="ship"><animateMotion dur="${dur}s" begin="${(i++ % 5) * 0.7}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`;
    };
    const CITIES = ["tehran", "mashhad", "tabriz", "isfahan", "shiraz", "ahvaz", "lorestan", "yazd", "kerman", "arak", "qom"];
    const BEND = [0.12, -0.12, 0.1, 0.08, 0.1, 0.14, 0.12, 0.04, -0.06, 0.1, 0.11];
    CITIES.forEach((c, k) =>
      add(c, "jask", BEND[k], "land-route" + (only && only !== c ? " dim" : "") + (c === "shiraz" ? " main" : ""), 7 + (k % 6))
    );
    add("jask", "suwaiq", 0.25, "", 4);
    add("jask", "sq", 0.18, "", 4.5);
    add("dayyer", "ruwais", -0.25, "qatar", 3.5);
    let lb = "";
    const LBL = { qom: [14, 5, "start"], arak: [-12, 5, "end"], tehran: [0, -16, "middle"] };
    CITIES.forEach((c) => { const l = LBL[c] || [0, -16, "middle"]; lb += pin(pts[c], "city") + label(pts[c], l[0], l[1], l[2], "city-l"); });
    lb += pin(pts.jask) + label(pts.jask, 14, 5, "start", "port-l");
    lb += pin(pts.suwaiq) + label(pts.suwaiq, -12, 22, "end", "port-l");
    lb += pin(pts.sq) + label(pts.sq, 12, 26, "start", "port-l");
    lb += pin(pts.dayyer) + label(pts.dayyer, 12, -10, "start", "port-l");
    lb += pin(pts.ruwais) + label(pts.ruwais, -12, 4, "end", "port-l");
    return base(r + s + lb);
  }

  // mode 2: destination countries with pulsing pins, highlighted from service cards
  function gulf() {
    const dest = { om: "muscat", ae: "dubai", qa: "doha", sa: "riyadh" };
    let g = "";
    Object.entries(dest).forEach(([k, c]) => {
      const p = pts[c];
      g += `<path class="route land-route dest-line" data-c="${k}" d="${curve(pts.jask, p, 0.15)}"/>`;
      g += `<g class="dest-pin" data-c="${k}">${pin(p)}${label(p, 0, -18, "middle")}</g>`;
    });
    g += pin(pts.jask, "origin") + label(pts.jask, 14, 5, "start", "port-l");
    return base(g, "120 480 700 395");
  }

  window.renderMap = (el, mode, opts) => (el.innerHTML = mode === "gulf" ? gulf() : routes(opts));
  document.querySelectorAll("[data-map]").forEach((el) =>
    renderMap(el, el.dataset.map === "gulf" ? "gulf" : "routes", { only: el.dataset.only })
  );
})();

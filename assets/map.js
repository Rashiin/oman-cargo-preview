// Stylized map of Iran and the Persian Gulf. Projection: x = (lon-44)*50, y = (39.5-lat)*50
(function () {
  const P = (lon, lat) => [Math.round((lon - 44) * 50), Math.round((39.5 - lat) * 50)];
  const poly = (pts) => "M" + pts.map((p) => P(p[0], p[1]).join(",")).join(" L") + " Z";

  const IRAN = [[44,39.4],[44.8,39.7],[45.6,38.95],[46.5,38.9],[47,39.2],[47.8,39.7],[48.3,39.4],[48,38.9],[48.6,38.4],[48.87,38.43],[48.9,38],[49.1,37.6],[49.5,37.45],[50.3,37.15],[51,36.75],[52,36.6],[53,36.75],[53.95,36.85],[53.95,37.33],[55.4,38],[56.5,38.1],[57.3,38.2],[58.4,37.6],[59.3,37.5],[60.3,36.6],[61.2,36.6],[61.2,35.6],[60.9,34.3],[60.5,33.7],[60.9,33.5],[60.6,33],[60.85,32.2],[60.85,31.5],[61.8,31.3],[61.75,30.8],[60.9,29.86],[61.4,29.3],[61.9,28.5],[62.8,27.2],[63.2,26.6],[61.8,26.2],[61.6,25.2],[60.6,25.3],[59.5,25.45],[58.5,25.6],[57.77,25.64],[57.3,26.4],[57,27],[56.3,27.18],[55.6,26.7],[54.8,26.5],[53.7,26.8],[52.6,27.35],[51.4,27.9],[50.8,28.95],[50.5,29.6],[49.5,30.05],[48.9,30.4],[48.6,29.95],[48,30],[47.7,31],[47.85,31.8],[46.4,32.95],[45.5,33.9],[45.7,34.6],[46.1,35.1],[45.4,35.9],[44.8,37.2],[44.2,38],[44.4,38.4]];
  const ARABIA = [[48,30],[48,29.3],[48.6,28],[49.6,26.9],[50.2,26.2],[50.8,25.6],[50.8,24.8],[51.3,26.1],[51.6,25.3],[51.6,24.6],[52.6,24.2],[54.4,24.4],[55.3,25.3],[56,25.9],[56.3,26.4],[56.4,25.6],[56.3,25],[56.7,24.4],[57.4,23.9],[58.6,23.6],[59.8,22.5],[60,22],[44,22],[44,39.4],[44.4,38.4],[44.2,38],[44.8,37.2],[45.4,35.9],[46.1,35.1],[45.7,34.6],[45.5,33.9],[46.4,32.95],[47.85,31.8],[47.7,31]];
  const NORTH_W = [[44,41.5],[49.1,41.5],[49.1,41.2],[49.5,40.6],[50.3,40.3],[49.6,40],[49.4,39.4],[48.9,38.7],[48.87,38.43],[48.6,38.4],[48,38.9],[48.3,39.4],[47.8,39.7],[47,39.2],[46.5,38.9],[45.6,38.95],[44.8,39.7],[44,39.4]];
  const NORTH_E = [[52.9,41.5],[64,41.5],[64,25.2],[61.6,25.2],[61.8,26.2],[63.2,26.6],[62.8,27.2],[61.9,28.5],[61.4,29.3],[60.9,29.86],[61.75,30.8],[61.8,31.3],[60.85,31.5],[60.85,32.2],[60.6,33],[60.9,33.5],[60.5,33.7],[60.9,34.3],[61.2,35.6],[61.2,36.6],[60.3,36.6],[59.3,37.5],[58.4,37.6],[57.3,38.2],[56.5,38.1],[55.4,38],[53.95,37.33],[53.9,37.8],[53.9,38.6],[53.5,39.3],[53.1,39.6],[53,40],[52.8,40.5],[52.9,41.2]];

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
    sirik: { ll: [57.1, 26.52], fa: "بندر سیریک", port: 1 },
    bandarabbas: { ll: [56.27, 27.18], fa: "بندرعباس", port: 1 },
    sohar: { ll: [56.73, 24.36], fa: "بندر صحار", port: 1 },
    shinas: { ll: [56.47, 24.74], fa: "بندر شناص", port: 1 },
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

  const base = (extra, vb = "0 -100 980 975") => `<svg viewBox="${vb}" role="img" aria-label="نقشه ایران و مسیرهای حمل کالا به کشورهای حوزه خلیج فارس">
    <defs><linearGradient id="irg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4FC3F7" stop-opacity=".34"/><stop offset="1" stop-color="#1A75B8" stop-opacity=".16"/></linearGradient></defs>
    <path class="land nb" d="${poly(ARABIA)}"/>
    <path class="land nb" d="${poly(NORTH_W)}"/>
    <path class="land nb" d="${poly(NORTH_E)}"/>
    <path class="land ir" d="${poly(IRAN)}"/>
    <text class="country ir-name" x="500" y="330">ایران</text>
    <text class="country" x="180" y="830">عربستان</text>
    <text class="country sm" x="368" y="735">قطر</text>
    <text class="sea big" x="372" y="-30">دریای خزر</text>
    <text class="sea big" x="430" y="660" transform="rotate(-22 430 660)">خلیج فارس</text>
    <text class="sea big" x="770" y="760">دریای عمان</text>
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
    // the 8 active sea routes (Lengeh to Jebel Ali is suspended and left off)
    add("jask", "suwaiq", 0.25, "", 4);
    add("jask", "sq", 0.18, "", 4.5);
    add("jask", "shinas", 0.2, "", 4.2);
    add("sirik", "suwaiq", 0.12, "", 4.8);
    add("sirik", "sq", 0.2, "", 5.2);
    add("sirik", "shinas", -0.1, "", 4.4);
    add("bandarabbas", "sohar", -0.18, "", 5);
    add("dayyer", "ruwais", -0.25, "qatar", 3.5);
    let lb = "";
    const LBL = { qom: [14, 5, "start"], arak: [-12, 5, "end"], tehran: [0, -16, "middle"] };
    CITIES.forEach((c) => { const l = LBL[c] || [0, -16, "middle"]; lb += pin(pts[c], "city") + label(pts[c], l[0], l[1], l[2], "city-l"); });
    lb += pin(pts.jask) + label(pts.jask, 14, 8, "start", "port-l");
    lb += pin(pts.sirik) + label(pts.sirik, 14, 4, "start", "port-l");
    lb += pin(pts.bandarabbas) + label(pts.bandarabbas, -12, -8, "end", "port-l");
    lb += pin(pts.sohar) + label(pts.sohar, -12, 26, "end", "port-l");
    lb += pin(pts.shinas) + label(pts.shinas, -12, 12, "end", "port-l");
    lb += pin(pts.suwaiq) + label(pts.suwaiq, -6, 26, "end", "port-l");
    lb += pin(pts.sq) + label(pts.sq, 14, 22, "start", "port-l");
    // small-cargo warehouses: Tehran, Shiraz (own), Muscat (own), Dubai, Doha
    [["tehran", 1], ["shiraz", 1], ["muscat", 0], ["dubai", 0], ["doha", 0]].forEach(([c, inIran]) => {
      const p = pts[c];
      lb += `<g class="wh"><rect x="${p.x - 7}" y="${p.y + (inIran ? 9 : -7)}" width="14" height="11" rx="2"/><path d="M${p.x - 7},${p.y + (inIran ? 9 : -7)} l7,-5 l7,5" /></g>`;
      const WL = { muscat: [0, -14, "middle"], dubai: [-14, -1, "end"], doha: [0, 22, "middle"] };
      if (!inIran) { const w = WL[c]; lb += label(p, w[0], w[1], w[2], "wh-l"); }
    });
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

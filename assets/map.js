// Stylized Persian Gulf / Gulf of Oman map. x = (lon-51)*100, y = (28-lat)*100
(function () {
  const ports = {
    ba:     { x: 527, y: 82,  fa: "بندرعباس", side: "ir" },
    sirik:  { x: 610, y: 148, fa: "سیریک",   side: "ir" },
    jask:   { x: 677, y: 236, fa: "جاسک",    side: "ir" },
    sohar:  { x: 573, y: 364, fa: "صحار",    side: "om" },
    suwaiq: { x: 644, y: 415, fa: "سویق",    side: "om" },
    muscat: { x: 757, y: 438, fa: "سلطان قابوس (مسقط)", side: "om" },
    dubai:  { x: 430, y: 273, fa: "دبی",     side: "ae" },
    doha:   { x: 52,  y: 270, fa: "دوحه",    side: "qa" },
  };
  const sea = [
    ["ba", "sohar"], ["sirik", "suwaiq"], ["jask", "muscat"],
    ["jask", "sohar"], ["ba", "dubai"], ["ba", "doha"],
  ];
  const curve = (a, b, bend) => {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const dx = b.x - a.x, dy = b.y - a.y;
    return `M${a.x},${a.y} Q${mx - dy * bend},${my + dx * bend} ${b.x},${b.y}`;
  };
  const labelPos = {
    ba: [-14, -14, "end"], sirik: [14, -6, "start"], jask: [14, 4, "start"],
    sohar: [-14, 6, "end"], suwaiq: [10, 26, "start"], muscat: [12, 26, "middle"],
    dubai: [-12, 4, "end"], doha: [10, -14, "start"],
  };

  function build(opts = {}) {
    const highlight = opts.highlight; // [from,to] or undefined
    let routes = "", ships = "";
    sea.forEach(([f, t], i) => {
      const bend = f === "ba" && t === "doha" ? -0.12 : f === "ba" && t === "sohar" ? -0.18 : 0.18;
      const d = curve(ports[f], ports[t], bend);
      const on = !highlight || (highlight[0] === f && highlight[1] === t);
      routes += `<path id="r${i}" class="route ${on ? "" : "dim"}" d="${d}"/>`;
      if (on) ships += `<circle r="6" class="ship"><animateMotion dur="${5 + i}s" repeatCount="indefinite" rotate="auto"><mpath href="#r${i}"/></animateMotion></circle>`;
    });
    if (!highlight) routes += `<path class="route land-route" d="M573,364 Q500,330 430,273"/>`;
    let pins = "";
    Object.entries(ports).forEach(([k, p]) => {
      const [dx, dy, anchor] = labelPos[k];
      pins += `<g class="port"><circle class="ring" cx="${p.x}" cy="${p.y}" r="5"/><circle class="dot" cx="${p.x}" cy="${p.y}" r="5"/><text x="${p.x + dx}" y="${p.y + dy}" text-anchor="${anchor}">${p.fa}</text></g>`;
    });
    return `<svg viewBox="0 0 900 560" role="img" aria-label="نقشه مسیرهای حمل بار از بنادر ایران به عمان، امارات و قطر">
      <path class="land ir" d="M0,0 H900 V272 L800,262 L700,250 L677,236 L650,200 L610,148 L585,110 L555,84 L527,82 L480,110 L420,140 L350,150 L250,120 L150,80 L60,40 L0,30 Z"/>
      <path class="land" d="M0,180 L40,186 L62,240 L58,300 L20,322 L0,318 Z"/>
      <path class="land" d="M0,560 L0,338 L90,352 L200,382 L340,356 L430,273 L495,220 L520,176 L530,160 L546,192 L540,250 L534,288 L560,340 L573,364 L644,415 L700,430 L757,438 L820,470 L880,545 L900,560 Z"/>
      <text class="country" x="700" y="70">IRAN · ایران</text>
      <text class="country" x="640" y="520">OMAN · عمان</text>
      <text class="country" x="230" y="460">UAE · امارات</text>
      <text class="sea" x="250" y="230">خلیج فارس</text>
      <text class="sea" x="720" y="345">دریای عمان</text>
      ${routes}${ships}${pins}
    </svg>`;
  }
  window.renderMap = (el, opts) => { el.innerHTML = build(opts); };
  document.querySelectorAll("[data-map]").forEach((el) => {
    const h = el.dataset.map ? el.dataset.map.split(",") : undefined;
    renderMap(el, { highlight: h });
  });
})();

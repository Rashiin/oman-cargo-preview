// Flags from the flag-icons package (MIT), stored in assets/flags/*.svg
const FLAG_SRC = (c) => "assets/flags/" + c + ".svg";
window.FLAGS = {};
["om", "ae", "qa", "sa"].forEach((c) => (FLAGS[c] = '<img src="' + FLAG_SRC(c) + '" alt="" width="64" height="48" style="width:100%;height:100%;object-fit:cover;display:block">'));
document.querySelectorAll("[data-flag]").forEach((el) => (el.innerHTML = FLAGS[el.dataset.flag] || ""));

// waving flags: the flag image is cut into vertical slices that bob on a delayed sine
document.querySelectorAll("[data-wave]").forEach((el) => {
  const c = el.dataset.wave; if (!FLAGS[c]) return;
  const n = 16, w = el.offsetWidth || 64, h = el.offsetHeight || 48;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.style.backgroundImage = "url(" + FLAG_SRC(c) + ")";
    s.style.backgroundSize = w + "px " + h + "px";
    s.style.backgroundPosition = -(i * w / n) + "px 0";
    s.style.animationDelay = (-i * 0.12) + "s";
    el.appendChild(s);
  }
});

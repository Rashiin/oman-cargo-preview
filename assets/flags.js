// Simplified flags (no emblems), filled into any element with data-flag="om|ae|qa|sa"
window.FLAGS = {
  om: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#DB161B"/><rect y="13.33" width="30" height="6.67" fill="#008000"/><rect width="8" height="20" fill="#DB161B"/></svg>',
  ae: '<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#00732F"/><rect y="6.67" width="30" height="6.67" fill="#fff"/><rect y="13.33" width="30" height="6.67" fill="#000"/><rect width="8" height="20" fill="#FF0000"/></svg>',
  qa: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#8A1538"/><path fill="#fff" d="M0,0H11L14,1.11L11,2.22L14,3.33L11,4.44L14,5.56L11,6.67L14,7.78L11,8.89L14,10L11,11.11L14,12.22L11,13.33L14,14.44L11,15.56L14,16.67L11,17.78L14,18.89L11,20H0Z"/></svg>',
  sa: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#006C35"/><rect x="7" y="13.2" width="16" height="1.1" rx=".5" fill="#fff"/><rect x="21.5" y="12.4" width="1" height="2.7" fill="#fff"/><rect x="9" y="6" width="12" height="1" rx=".5" fill="#fff" opacity=".9"/><rect x="10.5" y="8.5" width="9" height="1" rx=".5" fill="#fff" opacity=".9"/></svg>',
};
document.querySelectorAll("[data-flag]").forEach((el) => (el.innerHTML = FLAGS[el.dataset.flag] || ""));

// waving flags: the flag image is cut into vertical slices that bob on a delayed sine
document.querySelectorAll("[data-wave]").forEach((el) => {
  const svg = FLAGS[el.dataset.wave]; if (!svg) return;
  const url = "url(\"data:image/svg+xml," + encodeURIComponent(svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" ')) + "\")";
  const n = 16, w = el.offsetWidth || 64;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.style.backgroundImage = url;
    s.style.backgroundPosition = -(i * w / n) + "px 0";
    s.style.animationDelay = (-i * 0.12) + "s";
    el.appendChild(s);
  }
});

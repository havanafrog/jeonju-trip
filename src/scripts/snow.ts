// 누른 자리에서 눈송이가 터졌다가 떨어집니다. transform과 opacity만 움직여 화면 주사율 그대로 재생됩니다.
const FLAKE = '<svg viewBox="-12 -12 24 24"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">' +
  [0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0-10V10M-3-8L0-5L3-8M-3 8L0 5L3 8"/>`).join("") + "</g></svg>";

export function burst(from: Element, count = 22) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = from.getBoundingClientRect();
  const layer = document.createElement("div");
  layer.className = "burst";
  layer.style.cssText = `left:${r.x + r.width / 2}px;top:${r.y + r.height / 2}px`;
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  const runs = Array.from({ length: count }, (_, i) => {
    const flake = document.createElement("i");
    const size = 7 + Math.random() * 13;
    if (i % 2) flake.innerHTML = FLAKE; else flake.className = "dot";
    flake.style.cssText = `width:${size}px;height:${size}px;margin:${-size / 2}px`;
    layer.append(flake);
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4, reach = 40 + Math.random() * 65;
    const x = Math.cos(angle) * reach, y = Math.sin(angle) * reach - 18, turn = Math.random() * 360 - 180;
    return flake.animate([
      { transform: "scale(.2)", opacity: 1, easing: "cubic-bezier(.1, .8, .3, 1)" },
      { transform: `translate(${x}px, ${y}px) rotate(${turn}deg)`, opacity: 1, offset: 0.35, easing: "ease-in" },
      { transform: `translate(${x * 1.25}px, ${y + 95}px) rotate(${turn * 2}deg) scale(.6)`, opacity: 0 },
    ], { duration: 950 + Math.random() * 450, fill: "forwards" }).finished;
  });
  Promise.allSettled(runs).then(() => layer.remove());
}

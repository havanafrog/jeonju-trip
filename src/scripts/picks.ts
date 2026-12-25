import { burst } from "./snow";

// 고른 곳은 이 휴대폰(localStorage)에만 저장됩니다.
const KEY = "picks";
const load = (): string[] => {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); return Array.isArray(v) ? v.map(String) : []; } catch { return []; }
};
const picks = new Set(load());
export const isPicked = (id: number | string) => picks.has(String(id));

export function initPicks() {
  const bar = document.querySelector<HTMLElement>(".pickbar")!;
  const only = bar.querySelector<HTMLButtonElement>("button")!;
  const count = bar.querySelector("b")!;
  const setOnly = (on: boolean) => {
    document.body.classList.toggle("only-picked", on);
    only.setAttribute("aria-pressed", String(on));
  };
  const render = () => {
    document.querySelectorAll<HTMLElement>("[data-pick]").forEach(b => b.setAttribute("aria-pressed", String(isPicked(b.dataset.pick!))));
    document.querySelectorAll<HTMLElement>("[data-id]").forEach(e => e.classList.toggle("picked", isPicked(e.dataset.id!)));
    const n = document.querySelectorAll("li.picked").length;
    if (n) count.textContent = String(n);
    bar.classList.toggle("on", n > 0);
    bar.inert = n === 0;
    if (!n) setOnly(false);
  };
  // 지도 말풍선 안의 버튼까지 받으려고 capture 단계에서 듣습니다.
  document.addEventListener("click", e => {
    const button = (e.target as Element).closest<HTMLElement>("[data-pick]");
    const id = button?.dataset.pick;
    if (!id) return;
    if (picks.has(id)) picks.delete(id);
    else { picks.add(id); burst(button.querySelector("svg") ?? button); }
    try { localStorage.setItem(KEY, JSON.stringify([...picks])); } catch { /* 저장이 막혀도 화면에서는 고를 수 있습니다 */ }
    render();
  }, true);
  only.addEventListener("click", () => {
    setOnly(!document.body.classList.contains("only-picked"));
    const spots = document.querySelector<HTMLElement>("#spots")!;
    if (!spots.hidden && spots.getBoundingClientRect().top < 0) spots.scrollIntoView();
  });
  render();
}

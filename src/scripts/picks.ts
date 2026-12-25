import { burst } from "./snow";

// 고른 곳과 삭제한 곳은 이 휴대폰(localStorage)에만 저장됩니다.
const load = (key: string): string[] => {
  try { const v = JSON.parse(localStorage.getItem(key) ?? "[]"); return Array.isArray(v) ? v.map(String) : []; } catch { return []; }
};
const save = (key: string, ids: Set<string>) => {
  try { localStorage.setItem(key, JSON.stringify([...ids])); } catch { /* 저장이 막혀도 이번 화면에서는 쓸 수 있습니다 */ }
};
const picks = new Set(load("picks"));
const removed = new Set(load("removed"));
export const isRemoved = (id: number | string) => removed.has(String(id));
// 삭제해도 고른 기록은 남겨 두어, 되돌리면 체크까지 돌아옵니다.
export const isPicked = (id: number | string) => picks.has(String(id)) && !isRemoved(id);

export function initPicks() {
  const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
  const bar = $(".pickbar"), only = $<HTMLButtonElement>(".pickbar button"), count = $(".pickbar b");
  const toast = $(".toast"), toastName = $(".toast span"), undo = $<HTMLButtonElement>(".toast button");
  const trash = $(".trash"), trashCount = $(".trash b"), trashList = $(".trash ul");
  const row = (id: string) => document.querySelector<HTMLElement>(`li[data-id="${CSS.escape(id)}"]`);
  const nameOf = (id: string) => row(id)?.querySelector("strong")?.textContent ?? "";
  const setOnly = (on: boolean) => {
    document.body.classList.toggle("only-picked", on);
    only.setAttribute("aria-pressed", String(on));
  };
  const render = () => {
    document.querySelectorAll<HTMLElement>("[data-pick]").forEach(b => b.setAttribute("aria-pressed", String(isPicked(b.dataset.pick!))));
    document.querySelectorAll<HTMLElement>("[data-id]").forEach(e => {
      e.classList.toggle("picked", isPicked(e.dataset.id!));
      e.classList.toggle("removed", isRemoved(e.dataset.id!));
    });
    document.querySelectorAll<HTMLElement>("[data-panel]:has(li[data-id])").forEach(p => {
      $(`[data-cat="${p.dataset.panel}"] small`).textContent = String(p.querySelectorAll("li[data-id]:not(.removed)").length);
    });
    const n = document.querySelectorAll("li.picked").length;
    if (n) count.textContent = String(n);
    bar.classList.toggle("on", n > 0);
    bar.inert = n === 0;
    if (!n) setOnly(false);

    const gone = [...removed].filter(row);
    trash.hidden = gone.length === 0;
    trashCount.textContent = String(gone.length);
    trashList.replaceChildren(...gone.map(id => {
      const li = document.createElement("li"), b = document.createElement("button");
      b.type = "button";
      b.dataset.restore = id;
      b.textContent = nameOf(id);
      b.setAttribute("aria-label", `${nameOf(id)} 되돌리기`);
      li.append(b);
      return li;
    }));
  };

  let timer = 0;
  // 키보드로 되돌리기 버튼에 머무는 동안에는 닫지 않습니다.
  const expire = () => { timer = window.setTimeout(() => toast.matches(":has(:focus-visible)") ? expire() : hideToast(), 6000); };
  const hideToast = () => { clearTimeout(timer); toast.classList.remove("on"); toast.inert = true; };
  const restore = (ids: string[]) => {
    ids.forEach(id => removed.delete(id));
    save("removed", removed);
    if (!undo.dataset.restore || !isRemoved(undo.dataset.restore)) hideToast();
    render();
  };
  const remove = async (id: string, keyboard: boolean) => {
    if (isRemoved(id)) return;
    removed.add(id);
    save("removed", removed);
    toast.inert = false;
    toastName.textContent = `${nameOf(id)} 삭제함`;
    undo.dataset.restore = id;
    toast.classList.add("on");
    if (keyboard) undo.focus({ preventScroll: true });
    clearTimeout(timer);
    expire();
    const li = row(id);
    if (li?.offsetHeight && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      li.style.overflow = "hidden";
      await li.animate([
        { height: `${li.offsetHeight}px`, opacity: 1, transform: "none" },
        { height: `${li.offsetHeight}px`, opacity: 0, transform: "translateX(-40px)", offset: 0.5 },
        { height: "0px", opacity: 0, transform: "translateX(-40px)" },
      ], { duration: 300, easing: "ease-out" }).finished;
      li.style.overflow = "";
    }
    render();
  };

  // 지도 말풍선 안의 버튼까지 받으려고 capture 단계에서 듣습니다.
  document.addEventListener("click", e => {
    const button = (e.target as Element).closest<HTMLElement>("[data-pick], [data-remove], [data-restore]");
    if (!button) return;
    const { pick, remove: gone, restore: back } = button.dataset;
    if (gone) return void remove(gone, e.detail === 0);
    if (back) {
      restore([back]);
      if (e.detail === 0) row(back)?.querySelector<HTMLElement>("[data-remove]")?.focus();
      return;
    }
    if (!pick) return;
    if (picks.has(pick)) picks.delete(pick);
    else { picks.add(pick); burst(button.querySelector("svg") ?? button); }
    save("picks", picks);
    render();
  }, true);
  $(".trash .every").addEventListener("click", () => restore([...removed]));
  only.addEventListener("click", () => {
    setOnly(!document.body.classList.contains("only-picked"));
    const spots = $("#spots");
    if (!spots.hidden && spots.getBoundingClientRect().top < 0) spots.scrollIntoView();
  });
  render();
}

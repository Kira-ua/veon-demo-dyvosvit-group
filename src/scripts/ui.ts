// Small interface layer: call panel (dialog), mobile menu, header state, sticky call bar. No libraries.
// Without scripts every trigger is a plain link to the phone directory, and the content is all visible.

const root = document.documentElement;
const body = document.body;
const dialog = document.getElementById("call") as HTMLDialogElement | null;
const triggers = document.querySelectorAll<HTMLAnchorElement>("[data-call-open]");
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
const menu = document.getElementById("menu");
const header = document.querySelector<HTMLElement>("[data-hdr]");
const heroText = document.querySelector<HTMLElement>("[data-hero-text]");
const hero = document.getElementById("hero");
const sticky = document.querySelector<HTMLElement>("[data-sticky-call]");

let lastTrigger: HTMLElement | null = null;

function setExpanded(open: boolean): void {
  triggers.forEach((t) => t.setAttribute("aria-expanded", String(open)));
}

function closeMenu(): void {
  if (!menuBtn || !menu) return;
  menuBtn.setAttribute("aria-expanded", "false");
  menu.classList.remove("is-open");
  body.classList.remove("is-menu-open");
}

if (dialog && typeof dialog.showModal === "function") {
  setExpanded(false);
  triggers.forEach((t) => {
    t.addEventListener("click", (e) => {
      e.preventDefault();
      closeMenu();
      lastTrigger = t;
      dialog.showModal();
      body.classList.add("is-call-open");
      setExpanded(true);
    });
  });
  dialog.querySelectorAll("[data-call-close]").forEach((b) => b.addEventListener("click", () => dialog.close()));
  // A click on the backdrop (outside the panel box) closes it.
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dialog.close();
  });
  dialog.addEventListener("close", () => {
    body.classList.remove("is-call-open");
    setExpanded(false);
    lastTrigger?.focus();
  });
}

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    body.classList.toggle("is-menu-open", open);
  });
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { closeMenu(); menuBtn.focus(); }
  });
  window.matchMedia("(min-width: 70rem)").addEventListener("change", (m) => { if (m.matches) closeMenu(); });
}

// Header: transparent on the amber morning, solid white once the hero text has passed under it.
if (header && heroText && "IntersectionObserver" in window) {
  const headerH = (): number => header.getBoundingClientRect().height;
  const io = new IntersectionObserver(([entry]) => {
    const passed = !entry.isIntersecting && entry.boundingClientRect.top < headerH();
    header.classList.toggle("is-solid", passed);
  }, { rootMargin: `-${Math.round(headerH())}px 0px 0px 0px` });
  io.observe(heroText);
}

// Sticky call bar (phones): shown after the first screen.
if (sticky && hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([entry]) => {
    sticky.classList.toggle("is-shown", !entry.isIntersecting && entry.boundingClientRect.top < 0);
  });
  io.observe(hero);
}

root.classList.add("ui-ready");

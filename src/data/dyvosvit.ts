// Facts for the homepage. Source: veon/client.json (ids in comments). Nothing here is invented.

export const BASE = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
export const asset = (p: string): string => `${BASE}${p.replace(/^\//, "")}`;

export interface Phone { display: string; tel: string; }
export interface Unit {
  id: "sadok" | "shkola" | "litsei" | "basein" | "tabir";
  name: string;      // short name
  full: string;      // name used in directories
  age: string;       // age or classes
  phones: Phone[];
  hours?: string;    // call hours, only where company.contacts.hours names them («контакти»)
}

const p = (display: string, tel: string): Phone => ({ display, tel });

// company.contacts.phones[0–5]; call hours: company.contacts.hours[0] (садок, «контакти»).
// School and upper grades: client.json gives only visitor hours (прийом відвідувачів), not call hours — no hours line.
export const UNITS: Unit[] = [
  { id: "sadok", name: "Садок", full: "Дитячий садок", age: "1,5–6 років",
    phones: [p("+38 (068) 817 49 81", "+380688174981"), p("+38 (096) 135 86 33", "+380961358633")], hours: "Прийом дзвінків: Пн–Пт 9:00–18:00" },
  { id: "shkola", name: "Початкова школа", full: "Початкова школа", age: "0–4 клас",
    phones: [p("+38 (097) 314 76 85", "+380973147685")] },
  { id: "litsei", name: "Ліцей", full: "Ліцей", age: "5–12 клас",
    phones: [p("+38 (067) 938 17 78", "+380679381778")] },
  { id: "basein", name: "Басейн", full: "Дитячий басейн", age: "з раннього віку",
    phones: [p("+38 (068) 526 15 82", "+380685261582")] },
  { id: "tabir", name: "Літній табір", full: "Літній табір", age: "6–14 років",
    phones: [p("+38 (063) 433 07 25", "+380634330725")] },
];
export const unit = (id: Unit["id"]): Unit => UNITS.find((u) => u.id === id)!;

// socials[] — all confirmed, grouped by subdivision (W-I013)
export const SOCIALS = [
  { unit: "Садок", links: [
    { label: "Instagram", url: "https://instagram.com/dyvosvit.sadok.lviv" },
    { label: "Facebook", url: "https://www.facebook.com/Дитячий-садок-Дивосвіт-на-Південному-182318550007062/" },
  ] },
  { unit: "Початкова школа", links: [
    { label: "Instagram", url: "https://www.instagram.com/pochatkova_dyvosvit" },
    { label: "Facebook", url: "https://www.facebook.com/Duvosvit2010" },
  ] },
  { unit: "Ліцей", links: [
    { label: "Instagram", url: "https://www.instagram.com/dyvosvit_lviv" },
    { label: "Facebook", url: "https://www.facebook.com/NVKDyvosvit" },
  ] },
];
export const SAME_AS = SOCIALS.flatMap((s) => s.links.map((l) => l.url));

export const EMAIL = "nvkdyvosvit@gmail.com"; // company.contacts.emails[0], to confirm with the client (W-R010)
export const ADDRESS = "вул. Щирецька, 36, Львів";
export const MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("вул. Щирецька, 36, Львів");

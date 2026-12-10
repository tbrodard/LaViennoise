// Calcul des « 3ᵉ vendredis du mois » (scène ouverte), en heure de Suisse.

const TZ = "Europe/Zurich";

/** Date du jour à Zurich, sans l'heure (année, mois 0-11, jour). */
function todayInZurich() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  return { y: get("year"), m: get("month") - 1, d: get("day") };
}

/** Jour du mois du n-ième vendredi (rang 1 = premier). */
function nthFridayDay(year: number, month: number, rang: number) {
  const firstDow = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 = dim
  const firstFriday = 1 + ((5 - firstDow + 7) % 7);
  return firstFriday + 7 * (rang - 1);
}

export interface SceneDate {
  iso: string; // 2026-12-18
  jour: number;
  mois: string; // « décembre »
  moisCourt: string; // « déc. »
  complet: string; // « vendredi 18 décembre »
  joursRestants: number;
}

/** Les n prochains vendredis de rang `rang` du mois (aujourd'hui inclus). */
function prochainsVendredis(rang: number, n: number): SceneDate[] {
  const t = todayInZurich();
  const todayUtc = Date.UTC(t.y, t.m, t.d);
  const out: SceneDate[] = [];
  let y = t.y;
  let m = t.m;
  while (out.length < n) {
    const d = nthFridayDay(y, m, rang);
    const utc = Date.UTC(y, m, d);
    if (utc >= todayUtc) {
      const date = new Date(utc);
      const fmt = (o: Intl.DateTimeFormatOptions) =>
        new Intl.DateTimeFormat("fr-CH", { timeZone: "UTC", ...o }).format(date);
      out.push({
        iso: date.toISOString().slice(0, 10),
        jour: d,
        mois: fmt({ month: "long" }),
        moisCourt: fmt({ month: "short" }),
        complet: fmt({ weekday: "long", day: "numeric", month: "long" }),
        joursRestants: Math.round((utc - todayUtc) / 86_400_000),
      });
    }
    m += 1;
    if (m > 11) {
      m = 0;
      y += 1;
    }
  }
  return out;
}

/** Scène ouverte : chaque 3ᵉ vendredi du mois. */
export function prochainesScenes(n = 4): SceneDate[] {
  return prochainsVendredis(3, n);
}

/** Karaoké : chaque 2ᵉ vendredi du mois. */
export function prochainsKaraokes(n = 4): SceneDate[] {
  return prochainsVendredis(2, n);
}

/** Date du jour à Zurich au format AAAA-MM-JJ. */
export function aujourdhuiIso() {
  const t = todayInZurich();
  return new Date(Date.UTC(t.y, t.m, t.d)).toISOString().slice(0, 10);
}

/** Infos d'affichage pour une date AAAA-MM-JJ. */
export function infoDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  const fmt = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("fr-CH", { timeZone: "UTC", ...o }).format(d);
  return {
    iso,
    jourSemaine: fmt({ weekday: "long" }),
    jour: d.getUTCDate(),
    mois: fmt({ month: "long" }),
    complet: fmt({ weekday: "long", day: "numeric", month: "long" }),
    courte: fmt({ weekday: "short", day: "numeric", month: "short" }),
  };
}

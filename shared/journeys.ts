import {
  sampleDates,
  sampleHours,
  stations,
  hourText,
  type Station,
} from "./sample-board";

export const codes = Object.keys(stations) as Station[];
export const hours = sampleHours.slice(6, 21);
export const fares = [
  {
    name: "Advance",
    note: "Only the selected trains. You can’t take a later service.",
    extra: 0,
  },
  {
    name: "Flexible",
    note: "Take a different sample train on the same route and date.",
    extra: 750,
  },
];
export const seats = ["No preference", "Window", "Aisle"] as const;
export const defaultSearch = {
  from: "CBG" as Station,
  to: "KGX" as Station,
  date: sampleDates[0]!,
  hour: 9,
  returning: false,
  backDate: sampleDates[0]!,
  backHour: 17,
  party: 1,
  children: 0,
  railcard: false,
  direct: false,
};
export type Search = typeof defaultSearch;
export const initialChoice = { out: 0, back: 0, fare: 0, seat: 0 };
export type Choice = typeof initialChoice;
export const cash = (pence: number) => "£" + (pence / 100).toFixed(2);
export const times = (minutes: number) =>
  hourText(Math.floor(minutes / 60)) + ":" + hourText(minutes % 60);
export const dateLabel = (date: string) => {
  const day = sampleDates.indexOf(date);
  return (
    ["Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu"][day] +
    " " +
    (day + 1) +
    " Jan 2027"
  );
};
export function passengers(q: Search) {
  return (
    q.party +
    " adult" +
    (q.party === 1 ? "" : "s") +
    (q.children
      ? " · " + q.children + (q.children === 1 ? " child" : " children")
      : "") +
    (q.railcard ? " · 1 demo Railcard" : "")
  );
}

// Symmetric sample links, in minutes and pence. No live route or ticket inventory.
type Link = [Station, Station, number, number, Station?];
const links: Link[] = [
  ["CBG", "KGX", 52, 1400, "SVG"],
  ["CBG", "SVG", 32, 700],
  ["KGX", "SVG", 26, 700],
  ["PBO", "CBG", 50, 1200],
  ["PBO", "KGX", 48, 1600, "SVG"],
  ["PBO", "SVG", 32, 900],
  ["YRK", "CBG", 130, 3100, "PBO"],
  ["YRK", "PBO", 75, 1900],
  ["YRK", "SVG", 110, 2700, "PBO"],
  ["YRK", "KGX", 120, 3200, "PBO"],
  ["YRK", "LDS", 25, 650],
  ["LDS", "CBG", 140, 3500, "PBO"],
  ["LDS", "KGX", 132, 3400, "PBO"],
  ["LDS", "SVG", 118, 2900, "PBO"],
  ["LDS", "PBO", 85, 2200],
];
export function journeys(
  from: Station,
  to: Station,
  date: string,
  hour: number,
  direct: boolean,
) {
  const route = links.find(
    ([a, b]) => (from === a && to === b) || (from === b && to === a),
  );
  if (!route || !sampleDates.includes(date) || !hours.includes(hour)) return [];
  const [, , base, price, via] = route;
  const shift = sampleDates.indexOf(date) % 3;
  return [8, 32, 54]
    .map((offset, i) => {
      const leave = hour * 60 + offset + shift;
      const change = i === 1 ? via : undefined;
      const duration = base + (change ? 23 : 3 * i);
      const stop = leave + Math.round((base + 8) / 2);
      return {
        from,
        to,
        date,
        depart: times(leave),
        arrive: times(leave + duration),
        duration,
        change,
        price: price + [350, 0, 150][i]!,
        stop: times(stop),
        resume: times(stop + 12),
      };
    })
    .filter((t) => !direct || !t.change);
}
export type Train = ReturnType<typeof journeys>[number];
export function detail(t: Train) {
  return (
    t.duration +
    " min · " +
    (t.change
      ? "Change at " +
        stations[t.change] +
        " " +
        t.stop +
        " – " +
        t.resume +
        " · 12 min transfer"
      : "Direct")
  );
}
export function cost(t: Train, q: Search, fare: number) {
  const adult = t.price + fares[fare]!.extra;
  const saving = q.railcard ? Math.round(adult / 3) : 0;
  return adult * q.party + Math.round(adult / 2) * q.children - saving;
}
export function plan(q: Search, c: Choice) {
  const outward = journeys(q.from, q.to, q.date, q.hour, q.direct);
  const inbound = q.returning
    ? journeys(q.to, q.from, q.backDate, q.backHour, q.direct)
    : [];
  const first = outward[c.out];
  const returns = inbound.filter(
    (t) =>
      q.backDate > q.date ||
      (q.backDate === q.date && first && t.depart > first.arrive),
  );
  const error =
    q.from === q.to
      ? "Choose two different stations."
      : !first
        ? "No trains match this search."
        : q.returning && q.backDate < q.date
          ? "Choose a return date on or after your outward date."
          : q.returning && !returns.length
            ? "No return trains in that hour after arrival. Choose a later return or an earlier outward train."
            : "";
  const back = returns[c.back] ?? returns[0];
  const legs = error || !first ? [] : back ? [first, back] : [first];
  const totalFor = (fare: number) =>
    legs.reduce((sum, t) => sum + cost(t, q, fare), 0);
  const total = totalFor(c.fare);
  return {
    outward,
    returns,
    error,
    legs,
    totalFor,
    total,
    sats: (total * 10).toLocaleString("en-GB"),
  };
}

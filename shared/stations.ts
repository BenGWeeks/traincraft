import names from "./data/stations.json";

const normalise = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]/g, "");
const stations = Object.entries(names).map(([code, name]) => ({
  code,
  name,
  key: normalise(name),
}));
export function findStations(input: string) {
  const q = normalise(input);
  if (!q) return [];
  const score = (s: (typeof stations)[number]) => {
    if (s.code.toLowerCase() === q) return 0;
    if (s.key === q) return 1;
    if (s.key.startsWith(q)) return 2;
    if (s.key.includes(q)) return 3;
    return 4;
  };
  return stations
    .filter((s) => score(s) < 4)
    .sort((a, b) => score(a) - score(b))
    .slice(0, 8);
}

export function departureBoard(from: string, to?: string) {
  if (
    !Object.hasOwn(names, from) ||
    (to !== undefined && (!Object.hasOwn(names, to) || to === from))
  )
    throw new Error("Choose distinct stations by CRS code");
  return (
    "https://www.nationalrail.co.uk/live-trains/departures/" +
    from +
    "/" +
    (to ? to + "/" : "")
  );
}

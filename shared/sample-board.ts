// Synthetic subset of the public Darwin LDBWS 20220120 StationBoard response.
// No upstream data, tokens or runtime clock. January in Great Britain uses GMT.
export const stations = {
  CBG: "Cambridge",
  KGX: "London King’s Cross",
  SVG: "Stevenage",
  PBO: "Peterborough",
  YRK: "York",
  LDS: "Leeds",
};
export type Station = keyof typeof stations;
export const sampleDates = Array.from(
  { length: 7 },
  (_, i) => "2027-01-0" + (i + 1),
);
export const sampleHours = Array.from({ length: 24 }, (_, hour) => hour);
export const boardRoot = "/api/20220120/GetDepartureBoard";
export const hourText = (hour: number) => String(hour).padStart(2, "0");
export function boardPath(crs: Station, date: string, hour: number) {
  return `${boardRoot}/${crs}/${date}/${hourText(hour)}.json`;
}

type Service = {
  serviceID: string;
  operator: string;
  operatorCode: string;
  destination: { crs: string; locationName: string }[];
  serviceType: "train";
  std: string;
  etd?: string;
  isCancelled: boolean;
  platform?: string;
  cancelReason?: string;
  delayReason?: string;
};
export type StationBoard = {
  generatedAt: string;
  crs: Station;
  locationName: string;
  platformAvailable: boolean;
  areServicesAvailable: boolean;
  trainServices: Service[];
};
const operators = {
  GN: "Great Northern",
  GR: "LNER",
  TL: "Thameslink",
  LE: "Greater Anglia",
};
type Route = [string, string, keyof typeof operators, string];
const routes: Record<Station, Route[]> = {
  CBG: [
    ["KGX", stations.KGX, "GN", "1"],
    ["NRW", "Norwich", "LE", "5"],
    ["LST", "London Liverpool Street", "LE", "7"],
    ["KLN", "King’s Lynn", "GN", "4"],
  ],
  KGX: [
    ["CBG", stations.CBG, "GN", "9"],
    ["EDB", "Edinburgh Waverley", "GR", "4"],
    ["LDS", "Leeds", "GR", "1"],
    ["PBO", "Peterborough", "GN", "10"],
  ],
  PBO: [
    ["KGX", stations.KGX, "GR", "1"],
    ["YRK", stations.YRK, "GR", "4"],
    ["LDS", stations.LDS, "GR", "5"],
    ["CBG", stations.CBG, "LE", "7"],
  ],
  YRK: [
    ["KGX", stations.KGX, "GR", "3"],
    ["LDS", stations.LDS, "GR", "5"],
    ["EDB", "Edinburgh Waverley", "GR", "9"],
    ["PBO", stations.PBO, "GR", "3"],
  ],
  LDS: [
    ["KGX", stations.KGX, "GR", "8"],
    ["YRK", stations.YRK, "GR", "9"],
    ["EDB", "Edinburgh Waverley", "GR", "7"],
    ["PBO", stations.PBO, "GR", "8"],
  ],
  SVG: [
    ["KGX", stations.KGX, "GN", "1"],
    ["CBG", stations.CBG, "GN", "4"],
    ["PBO", "Peterborough", "TL", "3"],
    ["YRK", "York", "GR", "3"],
  ],
};

export function sampleBoard(
  crs: Station,
  date: string,
  hour: number,
): StationBoard & { synthetic: true } {
  if (
    !Object.hasOwn(stations, crs) ||
    !sampleDates.includes(date) ||
    !sampleHours.includes(hour)
  )
    throw new RangeError("Unknown sample board");
  const hh = hourText(hour);
  const day = sampleDates.indexOf(date);
  const quiet = hour < 5 || (day < 3 && hour === 5);
  const trainServices = quiet
    ? []
    : routes[crs].map(([code, name, op, platform], i): Service => {
        const minute = [8, 19, 37, 51][i]! + (day % 3);
        const time = (m: number) => hh + ":" + String(m).padStart(2, "0");
        const service: Service = {
          serviceID: `demo-${crs}-${date}-${hh}-${i}`,
          serviceType: "train",
          operator: operators[op],
          operatorCode: op,
          destination: [{ crs: code, locationName: name }],
          std: time(minute),
          isCancelled: false,
          etd: "On time",
          platform,
        };
        // Exercise disruption states without implying that every service is affected.
        if (i === 1 && (hour + day) % 3 === 0) {
          service.etd = time(minute + 6 + day);
          service.delayReason = "A late-running train ahead";
        }
        if (i === 2 && hour === 9) {
          service.etd = "Cancelled";
          service.isCancelled = true;
          service.cancelReason = "A fault on the train";
          delete service.platform;
        }
        if (i === 3) {
          delete service.platform;
          if (hour === 9) delete service.etd;
        }
        return service;
      });
  return {
    synthetic: true,
    generatedAt: date + "T" + hh + ":00:00Z",
    crs,
    locationName: stations[crs],
    platformAvailable: true,
    areServicesAvailable: true,
    trainServices,
  };
}

// The two-minute threshold is a TrainCraft demo policy.
export function readBoard(board: StationBoard, now: number) {
  const age = now - Date.parse(board.generatedAt);
  return {
    stale: !Number.isFinite(age) || age >= 120_000,
    services: board.trainServices.map((s) => ({
      ...s,
      status: s.isCancelled ? "Cancelled" : s.etd || "Unknown",
      platform: s.isCancelled ? undefined : s.platform,
    })),
  };
}

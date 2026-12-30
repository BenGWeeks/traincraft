import { expect, it } from "vitest";
import {
  sampleDates,
  sampleHours,
  sampleBoard,
  readBoard,
  boardPath,
  stations,
  type Station,
} from "../shared/sample-board";
it("covers seven January days and all station hours with deterministic fixtures", () => {
  const paths = new Set<string>();
  for (const code of Object.keys(stations) as Station[])
    for (const day of sampleDates)
      for (const hour of sampleHours) {
        paths.add(boardPath(code, day, hour));
        const board = sampleBoard(code, day, hour);
        expect(board.generatedAt.slice(0, 10)).toBe(day);
        expect(board.synthetic).toBe(true);
        expect(board.trainServices).toEqual(
          sampleBoard(code, day, hour).trainServices,
        );
        expect(
          board.trainServices.every((s) => s.serviceID.startsWith("demo-")),
        ).toBe(true);
      }
  expect(paths.size).toBe(1008);
  expect(sampleBoard("KGX", "2027-01-07", 3).trainServices).toEqual([]);
  expect(() => sampleBoard("XYZ" as Station, "2027-01-01", 1)).toThrow();
  expect(() => sampleBoard("CBG", "2027-01-08", 1)).toThrow();
  expect(() => sampleBoard("CBG", "2027-01-01", 24)).toThrow();
});
it("distinguishes missing predictions from cancellation, even at the stale boundary", () => {
  const board = sampleBoard("CBG", "2027-01-01", 9);
  const now = Date.parse(board.generatedAt);
  expect(readBoard(board, now + 119999).stale).toBe(false);
  const { services, stale } = readBoard(board, now + 120000);
  expect(stale).toBe(true);
  expect(services.map((s) => s.status)).toEqual([
    "On time",
    "09:25",
    "Cancelled",
    "Unknown",
  ]);
  expect(services[3]?.platform).toBeUndefined();
  expect(readBoard({ ...board, generatedAt: "" }, now).stale).toBe(true);
});

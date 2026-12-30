import { expect, it } from "vitest";
import {
  codes,
  defaultSearch as q,
  initialChoice as c,
  plan,
  passengers,
  detail,
  dateLabel,
  cash,
  journeys,
  hours,
} from "../shared/journeys";
import { sampleDates } from "../shared/sample-board";

it("offers dated services both ways across the sample network", () => {
  for (const from of codes)
    for (const to of codes)
      for (const date of sampleDates)
        for (const hour of hours) {
          const opts = journeys(from, to, date, hour, false);
          expect(opts).toHaveLength(from === to ? 0 : 3);
          for (const t of opts)
            if (t.depart >= t.arrive || t.arrive >= "24:00" || t.price <= 0)
              throw Error(JSON.stringify(t));
        }
  expect(dateLabel("2027-01-07")).toBe("Thu 7 Jan 2027");
  expect(plan({ ...q, date: "2027-01-08" }, c).error).toMatch(/No trains/);
  expect(plan({ ...q, to: "CBG" }, c).error).toMatch(/different stations/);
  expect(plan({ ...q, direct: true }, c).outward).toHaveLength(2);
  expect(detail(plan(q, c).legs[0]!)).toContain("Direct");
});
it("prices a whole party and applies a single discount per leg", () => {
  const result = plan({ ...q, party: 2 }, { ...c, out: 1, fare: 1 });
  expect(result.total).toBe(4300);
  expect(cash(result.total)).toBe("£43.00");
  expect(result.sats).toBe("43,000");
  expect(detail(result.legs[0]!)).toContain("Stevenage 10:02 – 10:14");
  const family = {
    ...q,
    returning: true,
    party: 2,
    children: 1,
    railcard: true,
  };
  expect(passengers(family)).toBe("2 adults · 1 child · 1 demo Railcard");
  expect(passengers(q)).toBe("1 adult");
  expect(passengers({ ...q, children: 2 })).toContain("2 children");
  expect(plan(family, c).total).toBe(2 * (3500 + 875 - 583));
});
it("rules out impossible and overlapping returns, including after a different outward selection", () => {
  const trip = { ...q, returning: true, backHour: 10 };
  expect(plan(trip, c).returns).toHaveLength(3);
  expect(plan(trip, { ...c, out: 1 }).returns.map((t) => t.depart)).toEqual([
    "10:54",
  ]);
  expect(plan(trip, { ...c, out: 2 }).legs.at(-1)?.depart).toBe("10:54");
  expect(plan({ ...trip, backHour: 9 }, c).total).toBe(0);
  expect(plan({ ...trip, backHour: 9 }, c).error).toMatch(/after arrival/);
  expect(plan({ ...trip, date: "2027-01-02" }, c).error).toMatch(/return date/);
  expect(
    plan({ ...trip, backDate: "2027-01-02", backHour: 6 }, c).legs[1]?.depart,
  ).toBe("06:09");
});

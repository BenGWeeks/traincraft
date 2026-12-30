import { expect, it } from "vitest";
import { findStations, departureBoard } from "../shared/stations";
import { simulateCheckout } from "../shared/checkout";

it("looks up stations by name, punctuation or code", () => {
  expect(findStations(" King’s cross ")[0]?.code).toBe("KGX");
  expect(findStations("cBg")[0]?.name).toBe("Cambridge");
  expect(findStations("cambridge")[0]?.code).toBe("CBG");
  expect(findStations("london")).toHaveLength(8);
  expect(findStations(" ")).toEqual([]);
  expect(findStations("notastation")).toEqual([]);
});
it("opens the public passenger board only for valid routes", () => {
  expect(departureBoard("CBG")).toBe(
    "https://www.nationalrail.co.uk/live-trains/departures/CBG/",
  );
  expect(departureBoard("CBG", "KGX")).toBe(
    "https://www.nationalrail.co.uk/live-trains/departures/CBG/KGX/",
  );
  for (const code of ["CBG", "bad", "constructor"])
    expect(() => departureBoard("CBG", code)).toThrow();
  expect(() => departureBoard("../")).toThrow();
});
it("keeps Lightning settlement separate from fulfilment in the demo", () => {
  const paid = simulateCheckout("awaiting-payment", "payment-confirmed");
  expect(paid).toBe("paid");
  expect(simulateCheckout(paid, "payment-confirmed")).toBe("paid");
  expect(simulateCheckout("awaiting-payment", "ticket-issued")).toBe(
    "awaiting-payment",
  );
  expect(simulateCheckout(paid, "ticket-issued")).toBe("issued");
  expect(simulateCheckout(paid, "issue-failed")).toBe("refund-review");
  const expired = simulateCheckout("awaiting-payment", "invoice-expired");
  expect(expired).toBe("expired");
  expect(simulateCheckout(expired, "payment-confirmed")).toBe("refund-review");
});

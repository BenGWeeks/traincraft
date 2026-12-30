// A conversation starter for testing a future retail integration. No wallet or rail credentials.
export type DemoState =
  "awaiting-payment" | "expired" | "paid" | "issued" | "refund-review";
export type DemoEvent =
  "invoice-expired" | "payment-confirmed" | "ticket-issued" | "issue-failed";
export function simulateCheckout(
  state: DemoState,
  event: DemoEvent,
): DemoState {
  if (state === "awaiting-payment") {
    if (event === "invoice-expired") return "expired";
    if (event === "payment-confirmed") return "paid";
  }
  if (state === "expired" && event === "payment-confirmed")
    return "refund-review";
  if (state === "paid") {
    if (event === "ticket-issued") return "issued";
    if (event === "issue-failed") return "refund-review";
  }
  return state;
}

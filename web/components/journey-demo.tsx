"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowLeft,
  Check,
  Ticket,
  Zap,
} from "lucide-react";
import { simulateCheckout, type DemoState } from "../../shared/checkout";
import { ThemeToggle } from "./theme-toggle";

import { stations, type Station } from "../../shared/sample-board";
import { SampleDepartures } from "./sample-departures";
const codes = Object.keys(stations) as Station[];
const order: Station[] = ["CBG", "SVG", "KGX"];
const fares = [
  {
    name: "Advance",
    note: "Only the selected train. You can’t take a later service.",
    extra: 0,
  },
  {
    name: "Flexible",
    note: "Take any of the sample trains on this route on the same day.",
    extra: 750,
  },
] as const;
const cash = (pence: number) => "£" + (pence / 100).toFixed(2);
function times(minutes: number) {
  return [Math.floor(minutes / 60) % 24, minutes % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
function journeys(from: Station, to: Station, hour: number) {
  const full = Math.abs(order.indexOf(from) - order.indexOf(to)) === 2;
  return [8, 32, 54].map((offset, i) => {
    const leave = hour * 60 + offset;
    const change = full && i === 1;
    const duration = full ? [52, 75, 58][i]! : 32 + i * 3;
    return {
      depart: times(leave),
      arrive: times(leave + duration),
      duration,
      change,
      price: (full ? 1400 : 700) + [350, 0, 150][i]!,
      stop: times(leave + 30),
      resume: times(leave + 42),
    };
  });
}
const primary =
  "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 font-bold text-slate-950 hover:bg-brand-hover";
const muted = "text-slate-600 dark:text-slate-300";
const card =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900";
type Step = "search" | "fares" | "checkout" | "result";

export function JourneyDemo() {
  const [from, setFrom] = useState<Station>("CBG");
  const [to, setTo] = useState<Station>("KGX");
  const [hour, setHour] = useState(9);
  const [party, setParty] = useState(1);
  const [step, setStep] = useState<Step>("search");
  const [train, setTrain] = useState(0);
  const [fare, setFare] = useState<0 | 1>(0);
  const [status, setStatus] = useState<DemoState>("awaiting-payment");
  const heading = useRef<HTMLHeadingElement>(null);
  const options = journeys(from, to, hour);
  const selected = options[train]!;
  const total = (selected.price + fares[fare].extra) * party;
  const titles = {
    search: "Plan a journey",
    fares: "Choose a train",
    checkout: "Review your trip",
    result:
      status === "issued"
        ? "Demo complete"
        : status === "paid"
          ? "Payment simulated"
          : status === "expired"
            ? "Quote expired"
            : "Refund review",
  };
  function go(next: Step) {
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }
  function finish(
    event:
      | "payment-confirmed"
      | "invoice-expired"
      | "ticket-issued"
      | "issue-failed",
  ) {
    setStatus((s) => simulateCheckout(s, event));
    go("result");
  }
  function station(
    label: string,
    value: Station,
    set: (code: Station) => void,
  ) {
    return (
      <label>
        {label}
        <select value={value} onChange={(e) => set(e.target.value as Station)}>
          {codes.map((c) => (
            <option key={c} value={c}>
              {stations[c]} ({c})
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <main className="journey min-h-svh bg-slate-50 pb-10 dark:bg-gray-950">
      <div className="hero relative isolate overflow-hidden">
        <div
          className="landscape pointer-events-none absolute bottom-0 right-0 -z-10"
          aria-hidden="true"
        />
        <header className="mx-auto flex max-w-5xl items-center justify-between px-5 pt-5">
          <a
            href="https://thetraincraft.com"
            className="flex items-center gap-2 text-2xl font-bold tracking-tight"
          >
            <Image src="/mark.svg" alt="" width={38} height={38} />
            TrainCraft
          </a>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white sm:inline">
              Interactive demo
            </span>
            <ThemeToggle />
          </div>
        </header>
        <div className="mx-auto max-w-5xl px-5 pt-8 pb-32 sm:pb-24">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest">
            Demo · Single journey
          </p>
          <h1
            ref={heading}
            tabIndex={-1}
            className="font-bold tracking-[-.055em] outline-none"
          >
            {titles[step]}
          </h1>
        </div>
      </div>
      <div className="relative mx-auto -mt-10 max-w-5xl px-4 sm:px-5">
        <section className={card + " p-5 sm:p-7"}>
          <p className={"mb-5 flex items-center gap-2 text-sm " + muted}>
            <Ticket size={19} className="shrink-0" />
            Sample times and fares. No real payments or tickets.
          </p>
          {step === "search" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (from !== to) {
                  setTrain(0);
                  setFare(0);
                  go("fares");
                }
              }}
            >
              <div className="relative grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                {station("From", from, setFrom)}
                <button
                  type="button"
                  aria-label="Swap stations"
                  onClick={() => {
                    setFrom(to);
                    setTo(from);
                  }}
                  className="absolute right-0 top-[78px] flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 sm:static sm:mb-1"
                >
                  <ArrowLeftRight size={18} />
                </button>
                {station("To", to, setTo)}
              </div>
              {from === to && (
                <p role="alert" className="mt-2 text-red-700 dark:text-red-300">
                  Choose two different stations.
                </p>
              )}
              <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_1.1fr] sm:items-end">
                <label>
                  Depart after
                  <select
                    value={hour}
                    onChange={(e) => setHour(Number(e.target.value))}
                  >
                    {Array.from({ length: 15 }, (_, i) => i + 6).map((h) => (
                      <option key={h} value={h}>
                        {times(h * 60)}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Passengers
                  <select
                    value={party}
                    onChange={(e) => setParty(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} adult{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </label>
                <button className={primary} disabled={from === to}>
                  Find trains <ArrowRight size={18} />
                </button>
              </div>
              <p className={muted + " mt-5 text-sm"}>
                Try Cambridge, Stevenage or London King’s Cross in either
                direction.
              </p>
            </form>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold tracking-tight sm:text-2xl">
                    {stations[from]} → {stations[to]}
                  </h2>
                  <p className={muted + " mt-1 text-sm"}>
                    {party} adult{party > 1 ? "s" : ""} ·{" "}
                    {step === "fares"
                      ? "After " + times(hour * 60)
                      : selected.depart +
                        " – " +
                        selected.arrive +
                        " · " +
                        fares[fare].name}
                  </p>
                </div>
                {step !== "result" && (
                  <button
                    className="flex items-center gap-1 text-sm font-semibold underline"
                    onClick={() => go(step === "fares" ? "search" : "fares")}
                  >
                    <ArrowLeft size={15} />
                    {step === "fares" ? "Edit search" : "Change train"}
                  </button>
                )}
              </div>
              {step === "fares" ? (
                <>
                  <fieldset className="mt-5 space-y-2">
                    <legend className="sr-only">Train times</legend>
                    {options.map((trip, i) => (
                      <label key={trip.depart} className="choice">
                        <input
                          type="radio"
                          name="train"
                          checked={i === train}
                          onChange={() => setTrain(i)}
                        />
                        <span>
                          <strong className="text-xl tracking-tight tabular-nums">
                            {trip.depart} – {trip.arrive}
                          </strong>
                          <span className={"block text-sm " + muted}>
                            {trip.duration} min ·{" "}
                            {trip.change ? "1 change" : "Direct"}
                          </span>
                          {trip.change && train === i && (
                            <span className="block text-sm">
                              Stevenage {trip.stop} – {trip.resume} · 12 min
                              transfer
                            </span>
                          )}
                        </span>
                        <span className="ml-auto font-bold">
                          {cash((trip.price + fares[fare].extra) * party)}
                        </span>
                      </label>
                    ))}
                  </fieldset>
                  <fieldset className="mb-5 mt-6 grid gap-3 sm:grid-cols-2">
                    <legend className="mb-2 font-bold">
                      Ticket flexibility
                    </legend>
                    {fares.map((f, i) => (
                      <label key={f.name} className="choice">
                        <input
                          type="radio"
                          name="fare"
                          checked={fare === i}
                          onChange={() => setFare(i === 1 ? 1 : 0)}
                        />
                        <span>
                          <strong>
                            {f.name} ·{" "}
                            {cash((selected.price + f.extra) * party)}
                          </strong>
                          <span className={"block text-sm " + muted}>
                            {f.note}
                          </span>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                  <button
                    className={primary}
                    onClick={() => {
                      setStatus("awaiting-payment");
                      go("checkout");
                    }}
                  >
                    Review trip · {cash(total)} <ArrowRight size={18} />
                  </button>
                </>
              ) : (
                <>
                  <div className="my-5 rounded-xl bg-slate-100 p-5 dark:bg-slate-800">
                    <p className="text-sm">
                      {selected.change
                        ? "Change at Stevenage · 12 min"
                        : "Direct"}{" "}
                      · {fares[fare].note}
                    </p>
                    <p className="mt-4 text-3xl font-bold tracking-tight">
                      {cash(total)}{" "}
                      <span className="text-base font-medium">
                        total for {party}
                      </span>
                    </p>
                    <p className="mt-2 flex items-center gap-1 font-semibold">
                      <Zap size={17} />
                      Bitcoin Lightning · {(total * 10).toLocaleString(
                        "en-GB",
                      )}{" "}
                      sats
                    </p>
                    <p className={muted + " mt-1 text-sm"}>
                      Fictional rate of 1,000 sats per pound. No wallet needed.
                    </p>
                  </div>
                  {step === "checkout" ? (
                    <>
                      <button
                        className={primary}
                        onClick={() => finish("payment-confirmed")}
                      >
                        Simulate payment
                      </button>
                      <button
                        className="mt-4 w-full underline"
                        onClick={() => finish("invoice-expired")}
                      >
                        Simulate an expired quote
                      </button>
                    </>
                  ) : (
                    <div aria-live="polite">
                      {status === "paid" ? (
                        <>
                          <p className="mb-4">
                            Payment received in the simulation. Ticket issuance
                            is still pending.
                          </p>
                          <button
                            className={primary}
                            onClick={() => finish("ticket-issued")}
                          >
                            Simulate ticket issuance
                          </button>
                          <button
                            className="mt-4 w-full underline"
                            onClick={() => finish("issue-failed")}
                          >
                            Simulate failed issuance
                          </button>
                        </>
                      ) : (
                        <>
                          {status === "issued" ? (
                            <p className="flex items-center gap-2 font-bold">
                              <Check />
                              Sample ticket · Not valid for travel
                            </p>
                          ) : status === "expired" ? (
                            <p>
                              No payment was made. Choose a new quote to
                              continue.
                            </p>
                          ) : (
                            <p>
                              Payment was simulated but the ticket failed. A
                              refund needs review. Do not pay again.
                            </p>
                          )}
                          <button
                            className={primary + " mt-5"}
                            onClick={() =>
                              go(status === "expired" ? "fares" : "search")
                            }
                          >
                            {status === "expired"
                              ? "Choose a new quote"
                              : "Start again"}
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </section>
        {step === "search" && <SampleDepartures from={from} hour={hour} />}
        <footer
          className={
            "mt-6 flex flex-wrap justify-between gap-3 text-sm " + muted
          }
        >
          <a href="https://thetraincraft.com/" className="underline">
            About TrainCraft
          </a>
          <a
            className="underline"
            href="https://github.com/BenGWeeks/traincraft/issues/new/choose"
          >
            Give feedback on GitHub
          </a>
        </footer>
      </div>
    </main>
  );
}

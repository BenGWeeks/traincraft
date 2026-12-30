"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowLeft,
  Ticket,
  Zap,
  TrainFront,
} from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { stations, sampleDates, type Station } from "../../shared/sample-board";
import {
  codes,
  hours,
  seats,
  defaultSearch,
  initialChoice,
  plan,
  cash,
  times,
  dateLabel,
  passengers,
  cost,
  detail,
  fares,
  type Search,
  type Train,
} from "../../shared/journeys";
import { SampleDepartures } from "./sample-departures";
const primary =
  "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 font-bold text-slate-950 hover:bg-brand-hover";
const muted = "text-slate-600 dark:text-slate-300";
const card =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900";

const titles = {
  search: "Plan a journey",
  fares: "Choose your trains",
  checkout: "Review your trip",
};
type Step = keyof typeof titles;

function field<T extends string | number>(
  label: string,
  value: T,
  options: readonly T[],
  change: (value: T) => void,
  format: (value: T) => string = String,
) {
  return (
    <label>
      {label}
      <select
        value={value}
        onChange={(e) => change(options[e.target.selectedIndex]!)}
      >
        {options.map((item) => (
          <option key={item} value={item}>
            {format(item)}
          </option>
        ))}
      </select>
    </label>
  );
}
const stationName = (c: Station) => stations[c] + " (" + c + ")";
const timeName = (h: number) => times(h * 60);

export function JourneyDemo({ androidDownload }: { androidDownload: boolean }) {
  // The static HTML can appear before React can handle a search locally.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [q, setQuery] = useState(defaultSearch);
  const [c, setChoice] = useState(initialChoice);
  const [step, setStep] = useState<Step>("search");
  const heading = useRef<HTMLHeadingElement>(null);
  function update(change: Partial<Search>) {
    setQuery({ ...q, ...change });
    setChoice(initialChoice);
  }
  const { outward, returns, error, legs, total, totalFor, sats } = plan(q, c);
  function go(next: Step) {
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }

  function trainList(title: string, options: Train[], key: "out" | "back") {
    const first = options[0];
    if (!first) return null;
    return (
      <fieldset className="mt-5 space-y-2">
        <legend className="mb-2 font-bold">
          {title} · {first.from} → {first.to} · {dateLabel(first.date)}
        </legend>
        {options.map((trip, i) => (
          <label key={trip.depart} className="choice">
            <input
              type="radio"
              name={key}
              checked={c[key] === i}
              onChange={() =>
                setChoice(
                  key === "out" ? { ...c, out: i, back: 0 } : { ...c, back: i },
                )
              }
            />
            <span>
              <strong className="text-lg tracking-tight tabular-nums sm:text-xl">
                {trip.depart} – {trip.arrive}
              </strong>
              <span className={"block text-sm " + muted}>{detail(trip)}</span>
            </span>
            <strong className="ml-auto">{cash(cost(trip, q, c.fare))}</strong>
          </label>
        ))}
      </fieldset>
    );
  }
  const warning = error && (
    <p role="alert" className="mt-3 font-medium text-red-700 dark:text-red-300">
      {error}
    </p>
  );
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
            Demo · {q.returning ? "Return" : "Single"} ·{" "}
            {step === "search" ? "1–7 January 2027" : dateLabel(q.date)}
          </p>
          <h1
            id="journey-heading"
            ref={heading}
            tabIndex={-1}
            className="font-bold tracking-[-.055em] outline-none"
          >
            {titles[step]}
          </h1>
        </div>
      </div>
      <div className="relative mx-auto -mt-10 max-w-5xl px-4 sm:px-5">
        <fieldset
          aria-labelledby="journey-heading"
          disabled={!ready}
          className={card + " min-w-0 p-5 sm:p-7"}
        >
          <noscript>
            Enable JavaScript to plan a journey on this device.
          </noscript>
          <p className={"mb-5 flex items-center gap-2 text-sm " + muted}>
            <Ticket size={19} className="shrink-0" />
            Sample times and fares. No real payments or tickets.
          </p>

          {step === "search" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!error) go("fares");
              }}
            >
              <div className="mb-4 flex w-fit gap-1 rounded-full bg-slate-100 p-1 dark:bg-slate-800">
                {["Single", "Return"].map((name, i) => (
                  <button
                    type="button"
                    key={name}
                    aria-pressed={q.returning === Boolean(i)}
                    className="rounded-full px-6 py-2 text-sm font-bold aria-pressed:bg-slate-950 aria-pressed:text-white dark:aria-pressed:bg-brand dark:aria-pressed:text-slate-950"
                    onClick={() => update({ returning: Boolean(i) })}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <div className="relative grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                {field(
                  "From",
                  q.from,
                  codes,
                  (from) => update({ from }),
                  stationName,
                )}
                <button
                  type="button"
                  aria-label="Swap stations"
                  onClick={() => update({ from: q.to, to: q.from })}
                  className="absolute right-4 top-[66px] flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 sm:static sm:mb-1"
                >
                  <ArrowLeftRight size={18} />
                </button>
                {field("To", q.to, codes, (to) => update({ to }), stationName)}
              </div>
              <div className="mt-4 grid grid-cols-[1.55fr_1fr] gap-3 sm:grid-cols-4">
                {field(
                  "Outward date",
                  q.date,
                  sampleDates,
                  (date) => update({ date }),
                  dateLabel,
                )}
                {field(
                  "Depart after",
                  q.hour,
                  hours,
                  (hour) => update({ hour }),
                  timeName,
                )}
                {q.returning && (
                  <>
                    {field(
                      "Return date",
                      q.backDate,
                      sampleDates,
                      (backDate) => update({ backDate }),
                      dateLabel,
                    )}
                    {field(
                      "Return after",
                      q.backHour,
                      hours,
                      (backHour) => update({ backHour }),
                      timeName,
                    )}
                  </>
                )}
                {field(
                  "Passengers",
                  q.party,
                  [1, 2, 3, 4],
                  (party) => update({ party }),
                  (n) => n + " adult" + (n === 1 ? "" : "s"),
                )}
                {field("Children", q.children, [0, 1, 2, 3, 4], (children) =>
                  update({ children }),
                )}
                {q.returning && (
                  <div className="col-span-2 self-center text-sm">
                    Each child pays half the sample adult fare. Return journeys
                    combine two singles.
                  </div>
                )}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <label className="check">
                  <input
                    type="checkbox"
                    checked={q.direct}
                    onChange={(e) => update({ direct: e.target.checked })}
                  />
                  Direct trains only
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={q.railcard}
                    onChange={(e) => update({ railcard: e.target.checked })}
                  />
                  Demo Railcard · ⅓ off one adult
                </label>
                <div className="w-full sm:ml-auto sm:w-60">
                  <button className={primary} disabled={!!error}>
                    {ready ? "Find trains" : "Loading planner…"}{" "}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
              {warning}
            </form>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold tracking-tight sm:text-2xl">
                    {stations[q.from]} {q.returning ? "↔" : "→"}{" "}
                    {stations[q.to]}
                  </h2>
                  <p className={muted + " mt-1 text-sm"}>
                    {passengers(q)} · Standard class
                  </p>
                </div>
                <button
                  className="flex items-center gap-1 text-sm font-semibold underline"
                  onClick={() => go(step === "fares" ? "search" : "fares")}
                >
                  <ArrowLeft size={15} />
                  {step === "fares" ? "Edit search" : "Change trains"}
                </button>
              </div>
              {step === "fares" ? (
                <>
                  {trainList("Outward", outward, "out")}
                  {trainList("Return", returns, "back")}
                  {warning}
                  {error ? (
                    <button
                      className={primary + " mt-4"}
                      onClick={() => go("search")}
                    >
                      Edit return time
                    </button>
                  ) : (
                    <>
                      <fieldset className="mt-6 grid gap-3 sm:grid-cols-2">
                        <legend className="mb-2 font-bold">
                          Ticket flexibility · whole trip
                        </legend>
                        {fares.map((f, i) => (
                          <label key={f.name} className="choice">
                            <input
                              type="radio"
                              name="fare"
                              checked={c.fare === i}
                              onChange={() => setChoice({ ...c, fare: i })}
                            />
                            <span>
                              <strong>
                                {f.name} · {cash(totalFor(i))}
                              </strong>
                              <span className={"block text-sm " + muted}>
                                {f.note}
                              </span>
                            </span>
                          </label>
                        ))}
                      </fieldset>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <label className="text-sm font-semibold">
                          Seat preference{" "}
                          <select
                            className="ml-1 rounded-lg border border-slate-400 bg-white px-2 py-3 dark:bg-slate-800"
                            value={c.seat}
                            onChange={(e) =>
                              setChoice({ ...c, seat: Number(e.target.value) })
                            }
                          >
                            {seats.map((name, i) => (
                              <option key={name} value={i}>
                                {name}
                              </option>
                            ))}
                          </select>
                        </label>
                        <span className={"text-sm " + muted}>
                          No seat is reserved.
                        </span>
                      </div>
                      <button
                        className={primary + " mt-5"}
                        onClick={() => go("checkout")}
                      >
                        Review trip · {cash(total)} <ArrowRight size={18} />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <>
                  {legs.map((t, i) => (
                    <div
                      key={t.from}
                      className="mt-5 border-t border-slate-300 pt-4 dark:border-slate-700"
                    >
                      <p className={"flex items-center gap-2 text-sm " + muted}>
                        <TrainFront size={17} />
                        {i ? "Return" : "Outward"} · {dateLabel(t.date)}
                      </p>
                      <div className="my-1 flex justify-between gap-4 text-lg font-bold">
                        <span>
                          {t.depart} {stations[t.from]} → {t.arrive}{" "}
                          {stations[t.to]}
                        </span>
                        <span>{cash(cost(t, q, c.fare))}</span>
                      </div>
                      <p className={muted + " text-sm"}>{detail(t)}</p>
                    </div>
                  ))}
                  <div className="my-5 rounded-xl bg-slate-100 p-5 dark:bg-slate-800">
                    <p>
                      <strong>{fares[c.fare]!.name}</strong> ·{" "}
                      {fares[c.fare]!.note}
                    </p>
                    <p className={muted + " mt-1 text-sm"}>
                      Seat preference · {seats[c.seat]}. No reservation.
                    </p>
                    <p className="mt-4 text-3xl font-bold tracking-tight">
                      {cash(total)} total
                    </p>
                    <p className="mt-2 flex items-center gap-1 font-semibold">
                      <Zap size={17} /> Bitcoin Lightning · {sats} sats
                    </p>
                    <p className={muted + " mt-1 text-sm"}>
                      Fictional rate of 1,000 sats per pound. No booking fees.
                    </p>
                  </div>
                  <p role="status" className="mb-4 font-semibold">
                    Demo ends here. Payments are disabled and no ticket has been
                    booked.
                  </p>
                  <button
                    className={primary}
                    onClick={() => {
                      setQuery(defaultSearch);
                      setChoice(initialChoice);
                      go("search");
                    }}
                  >
                    Start again
                  </button>
                </>
              )}
            </>
          )}
        </fieldset>
        {step === "search" && (
          <SampleDepartures
            from={q.from}
            hour={q.hour}
            date={q.date}
            key={q.date}
          />
        )}
        <footer
          className={
            "mt-6 flex flex-wrap justify-between gap-3 text-sm " + muted
          }
        >
          {androidDownload && (
            <a
              className="font-semibold underline"
              href="/traincraft-demo.apk"
              download
            >
              Download Android demo (APK)
            </a>
          )}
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

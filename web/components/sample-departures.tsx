"use client";
import { useState } from "react";
import { TrainFront } from "lucide-react";
import {
  boardPath,
  readBoard,
  sampleBoard,
  sampleDates,
  type Station,
} from "../../shared/sample-board";

export function SampleDepartures({
  from,
  hour,
}: {
  from: Station;
  hour: number;
}) {
  const [date, setDate] = useState("2027-01-01");
  const board = sampleBoard(from, date, hour);
  const { services } = readBoard(board, Date.parse(board.generatedAt));
  return (
    <section
      aria-label="Sample departures"
      className="mt-6 rounded-2xl bg-slate-900 p-5 text-white shadow-sm sm:p-7 dark:border dark:border-slate-700"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand">
            <TrainFront aria-hidden size={17} />
            Sample departures
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight">
            {board.locationName} · {board.generatedAt.slice(11, 16)}
          </h2>
        </div>
        <select
          aria-label="Sample board date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-lg border border-slate-500 bg-slate-800 px-3 py-2 text-sm font-semibold"
        >
          {sampleDates.map((d) => (
            <option key={d} value={d}>
              {new Date(d).toLocaleDateString("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "Europe/London",
              })}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-2 text-sm text-slate-300">
        All destinations from your selected station. Fictional data for testing
        only.
      </p>
      <table className="mt-4 w-full text-left text-sm tabular-nums">
        <thead className="text-xs text-slate-300">
          <tr>
            <th className="pr-2 pb-2">Time</th>
            <th className="pb-2">Destination</th>
            <th className="px-1 pb-2 text-center">Plat.</th>
            <th className="pb-2 text-right">Status</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.serviceID} className="border-t border-slate-700">
              <td className="py-3 pr-2 font-semibold">{s.std}</td>
              <td className="py-3">
                <strong>
                  {s.destination.map((d) => d.locationName).join(" & ")}
                </strong>
                <span className="block text-xs text-slate-300">
                  {s.operator}
                </span>
                {(s.delayReason || s.cancelReason) && (
                  <span className="block text-xs text-slate-300">
                    {s.delayReason || s.cancelReason}
                  </span>
                )}
              </td>
              <td className="px-1 text-center">
                {s.platform ?? (
                  <span aria-label="No platform announced">—</span>
                )}
              </td>
              <td
                className={
                  "text-right font-semibold " +
                  (s.isCancelled
                    ? "text-red-300"
                    : s.delayReason
                      ? "text-amber-300"
                      : s.status === "On time"
                        ? "text-brand"
                        : "text-slate-300")
                }
              >
                {s.delayReason && (
                  <span className="block text-xs">Delayed</span>
                )}
                {s.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap justify-between gap-2 border-t border-slate-700 pt-4 text-xs text-slate-300">
        <span>Simulated · January 2027 · GMT</span>
        <a
          href={boardPath(from, date, hour)}
          className="text-brand underline underline-offset-4"
        >
          View sample JSON
        </a>
      </div>
    </section>
  );
}

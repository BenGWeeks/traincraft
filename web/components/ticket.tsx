import { ArrowRight, TrainFront, UsersRound } from "lucide-react";

export function Ticket() {
  return (
    <figure
      className="ticket"
      aria-label="Sample TrainCraft ticket from Cambridge to London King’s Cross, not valid for travel"
    >
      <div className="flex items-center justify-between bg-brand text-brand-foreground px-[7%] py-[4%]">
        <div className="flex items-center gap-2 text-[5cqw] font-bold tracking-[-0.045em]">
          <TrainFront size="5cqw" aria-hidden="true" />
          TrainCraft
        </div>
        <span className="font-mono text-[3cqw] font-bold tracking-widest">
          GB / 001
        </span>
      </div>
      <div className="flex items-center justify-between px-[7%] py-[6%]">
        <div>
          <b>CBG</b>
          <small>Cambridge</small>
        </div>
        <ArrowRight size="10cqw" strokeWidth={1.6} aria-hidden="true" />
        <div className="text-right">
          <b>KGX</b>
          <small>London King’s Cross</small>
        </div>
      </div>
      <figcaption className="flex items-center justify-between border-t-2 border-dashed border-slate-300 dark:border-slate-600 px-[7%] py-[5%] font-mono text-[2.75cqw] font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
        <span className="flex items-center gap-2">
          <UsersRound size="4cqw" aria-hidden="true" />
          Community
        </span>
        Sample · Not valid for travel
      </figcaption>
    </figure>
  );
}

import { JourneyDemo } from "../components/journey-demo";
import { ThemeToggle } from "../components/theme-toggle";
import { Ticket } from "../components/ticket";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { buttonVariants } from "../components/ui/button";

const repository = "https://github.com/BenGWeeks/traincraft";
const demo = "https://demo.thetraincraft.com";
const principles = [
  {
    name: "Open source",
    detail:
      "Anyone can read the code, check how we compare fares and help improve TrainCraft.",
  },
  {
    name: "Privacy-first",
    detail:
      "Your searches stay on your device and we don’t build a central database of passenger profiles.",
  },
  {
    name: "Decentralised",
    detail:
      "You can run your own copy of TrainCraft without using our servers or creating an account with us.",
  },
  {
    name: "Independent",
    detail: "We don’t rely on government contracts or taxpayer funding.",
  },
  {
    name: "Sound money",
    detail:
      "We’re building an alternative to government-funded software, paid for with an alternative to government-issued money.",
  },
];

export default function Home() {
  if (process.env.TRAINCRAFT_DEMO === "1")
    return (
      <JourneyDemo
        androidDownload={process.env.TRAINCRAFT_ANDROID_DEMO === "1"}
      />
    );
  return (
    <main>
      <div className="hero relative isolate flex min-h-svh flex-col overflow-hidden">
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-3 py-6 min-[380px]:px-4 sm:px-12 sm:py-9">
          <div className="flex items-center gap-2 text-xl font-bold tracking-[-0.055em] max-[380px]:text-base sm:gap-3 sm:text-3xl">
            <Image
              src="/mark.svg"
              width={42}
              height={42}
              alt=""
              className="size-9 max-[380px]:size-8 sm:size-11"
            />
            TrainCraft
          </div>
          <nav className="flex items-center gap-2 min-[380px]:gap-3 sm:gap-7">
            <a
              className="hidden min-[500px]:inline text-xs sm:text-sm font-semibold hover:underline underline-offset-4"
              href="/llms.txt"
            >
              For agents
            </a>
            <a
              href={demo}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand px-3 text-sm font-bold text-brand-foreground hover:bg-brand-hover focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-slate-900 dark:focus-visible:outline-brand sm:px-5"
            >
              Try demo
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="max-[380px]:hidden"
              />
            </a>
            <ThemeToggle />
          </nav>
        </header>
        <div className="feature relative z-10 mx-auto grid max-w-7xl w-full items-center sm:px-12 px-5">
          <section className="intro">
            <h1 className="font-bold tracking-[-0.065em]">
              No tender
              <br />
              required
              <span className="text-brand-on-light dark:text-brand">.</span>
            </h1>
            <p className="mt-6 max-w-[28em] text-pretty text-lg leading-relaxed tracking-[-0.02em] text-slate-700 dark:text-slate-300 sm:text-xl">
              Join passengers, railway staff and developers building an
              open-source way to plan journeys, compare fares and buy train
              tickets across Great Britain.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-5">
              <a className={buttonVariants()} href={repository}>
                <Image alt="" src="/github.svg" width={23} height={23} />
                Join us on GitHub <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                href="#why"
                className="flex items-center gap-2 font-semibold text-sm hover:underline underline-offset-4"
              >
                Why we started <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </section>
          <Ticket />
        </div>
        <div className="landscape mt-auto" aria-hidden="true" />
      </div>
      <section id="why" className="bg-[#030712] text-white">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:px-12 sm:py-20 lg:max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
            <div>
              <h2 className="text-4xl sm:text-5xl tracking-tight font-bold">
                Why we started
              </h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-slate-300">
                <p>
                  The{" "}
                  <a href="https://www.find-tender.service.gov.uk/Notice/120045-2026">
                    Great British Railways tender
                  </a>{" "}
                  put the estimated maximum cost of its online ticket service at{" "}
                  <strong className="text-white">
                    £804 million including VAT
                  </strong>
                  . That covers up to ten years of building and running the
                  service. The buyer expects development to account for less
                  than 5% of the total.
                </p>
                <p>
                  We think passengers, railway staff and developers can build an
                  alternative together, starting with the journeys we know.
                </p>
                <p>
                  <a href={demo}>Try the interactive demo</a> in your browser or{" "}
                  <a href={demo + "/traincraft-demo.apk"}>
                    download the Android APK
                  </a>
                  . Both use fictional times and fares and stop before payment.
                </p>
                <p>
                  Ever wondered if you can take the next train when you miss a
                  connection?{" "}
                  <a href={repository + "/issues/new?template=feature.md"}>
                    Share a journey
                  </a>{" "}
                  or{" "}
                  <a href={repository + "/issues?labels=ready"}>
                    pick a feature
                  </a>
                  .
                </p>
              </div>
            </div>
            <section
              id="approach"
              aria-labelledby="approach-heading"
              className="scroll-mt-8"
            >
              <h2
                id="approach-heading"
                className="text-4xl sm:text-5xl tracking-tight font-bold"
              >
                Our approach
              </h2>
              <ul className="mt-7" role="list">
                {principles.map(({ name, detail }) => (
                  <li
                    key={name}
                    className="relative pl-8 pb-5 last:pb-0 before:absolute before:left-[7px] before:top-3 before:-bottom-3 before:w-0.5 before:bg-brand/40 last:before:hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 size-4 rounded-full border-[3px] border-brand bg-gray-950"
                    />
                    <h3 className="text-lg font-bold tracking-tight">{name}</h3>
                    <p className="mt-1 leading-relaxed text-slate-300">
                      {detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <p className="mt-10 border-t border-white/15 pt-6 text-sm leading-relaxed text-slate-400">
            TrainCraft does not sell tickets yet. We plan to accept Bitcoin only
            at launch, via the Lightning Network.
            <a href="/llms.txt" className="mt-4 block w-fit min-[500px]:hidden">
              For agents
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

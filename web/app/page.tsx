import { JourneyDemo } from "../components/journey-demo";
import { ThemeToggle } from "../components/theme-toggle";
import { Ticket } from "../components/ticket";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { buttonVariants } from "../components/ui/button";

const repository = "https://github.com/BenGWeeks/traincraft";
const demo = "https://demo.thetraincraft.com";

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
      <section id="why" className="bg-[#030712] text-white px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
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
              <strong className="text-white">£804 million including VAT</strong>
              . That covers up to ten years of building and running the service.
              The buyer expects development to account for less than 5% of the
              total.
            </p>
            <p>
              We think we can build our own rail app together, without waiting
              for a government contract or relying on government funding.
            </p>
            <p>
              <a href={demo}>Try the interactive demo</a> in your browser or{" "}
              <a href={demo + "/traincraft-demo.apk"}>
                download the Android APK
              </a>
              . Both use fictional times and fares and stop before payment.
            </p>
            <p>
              <a href={repository + "/issues/new?template=feature.md"}>
                Share a journey
              </a>{" "}
              or{" "}
              <a href={repository + "/issues?labels=ready"}>pick a feature</a>.
            </p>
          </div>
          <p className="mt-9 border-t border-white/15 pt-6 text-sm leading-relaxed text-slate-400">
            TrainCraft is independent and does not sell tickets yet. We plan to
            accept Bitcoin only at launch, via the Lightning Network.
            <a href="/llms.txt" className="mt-4 block w-fit min-[500px]:hidden">
              For agents
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

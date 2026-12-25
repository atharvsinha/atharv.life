import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MAILTO, profile } from "../lib/content";
import Rich from "./rich";
import SpeedDemo from "./speed-demo";

// The photo runs the full height of the headline, summary and bars beside it.
export default function Hero() {
  return (
    <section className="shell grid gap-12 pb-20 pt-10 md:pb-24 md:pt-12 lg:grid-cols-[1fr_min(28vw,25.5rem)] lg:gap-10 lg:pt-9 xl:gap-14">
      <div className="flex flex-col">
        {/* Beside the photo on wide screens, up here when the photo stacks below */}
        <p className="mb-4 text-xl font-bold leading-none tracking-[-0.02em] lg:hidden">{profile.title}</p>
        <h1 className="wide max-w-[15ch] text-[clamp(2.4rem,8.4vw,5.5rem)] leading-[0.98] lg:max-w-none lg:text-[min(6.2vw,5.55rem)]">
          {profile.headline}
        </h1>
        <p className="mt-5 max-w-[48rem] text-lg leading-normal text-soft"><Rich>{profile.summary}</Rich></p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={MAILTO} className="btn btn-solid">
            Email me
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
          </a>
          <Link href="/resume" className="btn btn-line">
            Resume
          </Link>
        </div>
        <div className="mt-10 lg:mt-auto lg:pt-8">
          <SpeedDemo />
        </div>
      </div>

      <figure className="flex flex-col">
        {/* A white mat with the nav bar's hairline and shadow */}
        <div className="flex-1 bg-[var(--mat)] p-2.5 shadow-[var(--mat-shadow)]">
          <div className="relative aspect-[4/5] h-full w-full overflow-hidden lg:aspect-auto">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Atharv on a dive boat, smiling, with the sea behind"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover object-[40%_50%]"
            />
          </div>
        </div>
        <figcaption className="hidden pt-5 lg:block text-[1.35rem] font-bold leading-none tracking-[-0.025em]">{profile.title}</figcaption>
      </figure>
    </section>
  );
}

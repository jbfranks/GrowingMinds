import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BotanicalDivider } from "@/components/BotanicalDivider";
import { GradeCard } from "@/components/GradeCard";
import { GRADES } from "@/data/grades";
import { SITE_INFO } from "@/data/siteContent";

export default function HomePage() {
  return (
    <div className="pb-16">
      {/* Section 1: Main Welcome Banner */}
      <section className="relative overflow-hidden border-b border-tan-border/80 bg-cream">
        <div className="relative mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-tan-border bg-paper shadow-sm">
            {/* Soft Watercolor Farmhouse Backdrop */}
            <div className="relative h-60 w-full sm:h-72 lg:h-80">
              <img
                src="/images/hero-farmhouse.png"
                alt="Soft watercolor farmhouse landscape with a red barn, windmill, pasture fence, sunflowers, and sage-green farm tractor"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-cream/92 via-cream/70 to-paper sm:from-cream/75 sm:via-cream/35 sm:to-paper"
              />
              {/* Centered Hero Title Overlay over Open Watercolor Sky */}
              <div className="absolute inset-x-0 top-0 flex flex-col items-center justify-center px-4 pt-5 text-center sm:pt-9">
                <h1 className="font-serif text-4xl font-bold tracking-tight text-forest drop-shadow-[0_1px_2px_rgba(255,253,249,0.95)] sm:text-5xl lg:text-6xl">
                  {SITE_INFO.title}
                </h1>
                <p className="mt-1.5 font-serif text-base italic font-medium text-forest sm:text-2xl">
                  {SITE_INFO.tagline}
                </p>
                <div className="kraft-ribbon mt-3.5 inline-block rounded-full px-5 py-1.5 sm:mt-4 sm:px-6">
                  <span className="font-hand text-base tracking-wide text-forest sm:text-xl">
                    {SITE_INFO.slogan}
                  </span>
                </div>
              </div>
            </div>

            {/* Welcome Introduction + CTA */}
            <div className="relative z-10 mx-auto max-w-3xl px-5 pb-9 pt-2 text-center sm:px-8 sm:pb-11">
              <p className="text-base leading-relaxed text-forest-muted sm:text-[17px]">
                {SITE_INFO.welcomeBannerIntro}
              </p>
              <p className="mt-3 font-hand text-xl text-sage-dark">
                {SITE_INFO.welcomeCallout}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 rounded-full bg-sage px-7 py-3 text-base font-bold text-paper shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-md"
                >
                  Explore Resources
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Explore by Grade Level */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <BotanicalDivider label="Explore by Grade Level" as="h2" />
        <p className="mx-auto mt-2 max-w-2xl text-center text-forest-muted">
          Choose a grade level below to jump straight to complete lesson bundles,
          hands-on classroom activities, and printable student worksheets.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {GRADES.map((grade) => (
            <GradeCard key={grade.slug} grade={grade} variant="compact" />
          ))}
        </div>
      </section>

      {/* Section 3: About Growing Minds */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="stitched-panel overflow-hidden rounded-3xl p-6 sm:p-9">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-4 flex justify-center">
              <div className="w-56 sm:w-64 p-1">
                <img
                  src="/images/accent-barn.png"
                  alt="Watercolor illustration of a red farmhouse barn, wooden fence, sunflowers, and sprouting seedlings"
                  className="h-auto w-full object-contain watercolor-blend"
                />
              </div>
            </div>

            <div className="md:col-span-8 text-center md:text-left">
              <h2 className="font-serif text-2xl font-bold text-forest sm:text-3xl">
                About Growing Minds
              </h2>
              <p className="mt-3 text-forest-muted leading-relaxed">
                {SITE_INFO.homeAboutSummary}
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-dusty-blue px-6 py-2.5 text-sm font-bold text-paper shadow-sm transition-all hover:-translate-y-0.5 hover:bg-dusty-blue-dark"
                >
                  Learn More About Growing Minds
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Closing Message */}
      <section className="mx-auto max-w-4xl px-4 pt-14 text-center sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-tan-border/80 bg-sage-wash/60 px-6 py-8 sm:px-10">
          <p className="font-hand text-2xl text-forest sm:text-3xl">
            &ldquo;{SITE_INFO.closingLine}&rdquo;
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-forest-muted sm:text-base">
            {SITE_INFO.finalWebsiteMessage}
          </p>
        </div>
      </section>
    </div>
  );
}

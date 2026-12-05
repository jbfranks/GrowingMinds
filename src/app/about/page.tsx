import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BotanicalDivider } from "@/components/BotanicalDivider";
import { ABOUT_CONTENT } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Read the story behind Growing Minds by founder Alexis Kilpatrick and why agriculture education matters in elementary classrooms.",
};

export default function AboutPage() {
  return (
    <div className="pb-16">
      {/* Section 1: Page Heading */}
      <section className="border-b border-tan-border/70 bg-parchment/45 py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <BotanicalDivider label={ABOUT_CONTENT.heading} as="h1" />
          <p className="mt-2 font-serif text-lg italic text-forest-muted sm:text-xl">
            {ABOUT_CONTENT.subheading}
          </p>
        </div>
      </section>

      {/* Section 2: My Story */}
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
        <div className="stitched-panel rounded-3xl p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            {/* Editorial Portrait Frame */}
            <div className="md:col-span-5 lg:col-span-4">
              <figure className="overflow-hidden rounded-2xl border-2 border-tan-border bg-cream p-3 shadow-xs">
                <div className="overflow-hidden rounded-xl bg-cream">
                  <img
                    src="/images/about-portrait.png"
                    alt="Warm watercolor portrait illustration of founder Alexis Kilpatrick in a navy FFA jacket holding a green sprouting seedling"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-center">
                  <span className="block font-serif text-lg font-bold text-forest">
                    {ABOUT_CONTENT.authorName}
                  </span>
                  <span className="block font-hand text-base text-wood">
                    {ABOUT_CONTENT.authorRole}
                  </span>
                  <span className="mt-0.5 block text-xs text-forest-muted">
                    Columbia Central Collegiate Academy
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* First-Person Story Copy */}
            <div className="md:col-span-7 lg:col-span-8 space-y-5 text-forest-muted leading-relaxed">
              <h2 className="font-serif text-2xl font-bold text-forest">
                My Story
              </h2>
              {ABOUT_CONTENT.storyParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-[17px] leading-[1.72]">
                  {paragraph}
                </p>
              ))}

              <div className="pt-2 border-t border-tan-border/60">
                <p className="font-serif text-lg font-bold text-forest">
                  {ABOUT_CONTENT.authorName}
                </p>
                <p className="text-sm font-semibold text-sage-dark">
                  {ABOUT_CONTENT.authorRole}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Purpose — Why Agriculture Education Matters */}
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-tan-border bg-sage-wash/75 p-6 sm:p-9">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <h2 className="font-serif text-2xl font-bold text-forest sm:text-3xl">
                {ABOUT_CONTENT.purposeHeading}
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-forest-muted">
                {ABOUT_CONTENT.purposeBody}
              </p>
            </div>

            <div className="md:col-span-4 flex justify-center">
              <div className="w-48 sm:w-56 p-1">
                <img
                  src="/images/accent-barn.png"
                  alt="Watercolor red barn, split-rail fence, sunflowers, and young seedlings"
                  className="h-auto w-full object-contain watercolor-blend"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Return to Resources */}
      <section className="mx-auto max-w-5xl px-4 pt-10 text-center sm:px-6 lg:px-8">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 rounded-full bg-sage px-8 py-3.5 text-base font-bold text-paper shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-md"
        >
          Explore the Resources
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}

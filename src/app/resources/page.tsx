import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { BotanicalDivider } from "@/components/BotanicalDivider";
import { GradeCard } from "@/components/GradeCard";
import { ResourceSearch } from "@/components/ResourceSearch";
import { GRADES } from "@/data/grades";
import { ALL_LESSONS, getLessonsForGrade } from "@/data/lessons";
import { RESOURCES_CONTENT, TEACHER_ORGANIZATIONS } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Browse the Growing Minds Resource Library by grade level (Kindergarten through Fourth Grade), search agriculture science topics, and explore trusted educator organizations.",
};

export default function ResourcesPage() {
  const topThreeGrades = GRADES.slice(0, 3);
  const bottomTwoGrades = GRADES.slice(3, 5);

  return (
    <div className="pb-16">
      {/* Section 1: Resources Welcome */}
      <section className="border-b border-tan-border/70 bg-parchment/45 py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="stitched-panel rounded-3xl p-6 sm:p-9">
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-8 text-center md:text-left">
                <h1 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
                  {RESOURCES_CONTENT.heading}
                </h1>
                <p className="mt-3 text-[17px] leading-relaxed text-forest-muted">
                  {RESOURCES_CONTENT.intro}
                </p>
              </div>
              <div className="md:col-span-4 flex justify-center">
                <div className="w-44 sm:w-52 p-1">
                  <img
                    src="/images/accent-garden.png"
                    alt="Watercolor galvanized watering can, garden trowel, seed packets, and sprouting seedlings"
                    className="h-auto w-full object-contain watercolor-blend"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Topic Filter */}
      <div className="mx-auto max-w-6xl px-4 pt-9 sm:px-6 lg:px-8">
        <ResourceSearch lessons={ALL_LESSONS} />
      </div>

      {/* Section 2: Grade-Level Selection (Balanced 3 + 2 Grid) */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <BotanicalDivider label="Choose a Grade Level to Get Started" as="h2" />
        <p className="mx-auto mt-2 max-w-2xl text-center text-forest-muted">
          Each grade-level page brings together complete science lessons,
          hands-on activities, matching printable worksheets, books, and videos.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topThreeGrades.map((grade) => (
            <GradeCard
              key={grade.slug}
              grade={grade}
              variant="detailed"
              lessonCount={getLessonsForGrade(grade.slug).length}
            />
          ))}
        </div>

        <div className="mx-auto mt-6 grid max-w-4xl gap-6 sm:grid-cols-2">
          {bottomTwoGrades.map((grade) => (
            <GradeCard
              key={grade.slug}
              grade={grade}
              variant="detailed"
              lessonCount={getLessonsForGrade(grade.slug).length}
            />
          ))}
        </div>
      </section>

      {/* Section 3: Helpful Resources for Teachers */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8">
        <BotanicalDivider
          label={RESOURCES_CONTENT.teacherResourcesHeading}
          as="h2"
        />
        <p className="mx-auto mt-2 max-w-2xl text-center text-forest-muted">
          {RESOURCES_CONTENT.teacherResourcesIntro}
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEACHER_ORGANIZATIONS.map((org) => (
            <article
              key={org.id}
              className="farm-card farm-card-interactive flex flex-col justify-between p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-gold-soft px-3 py-0.5 text-xs font-bold text-wood">
                  {org.badge}
                </span>
                <h3 className="mt-2.5 font-serif text-xl font-bold text-forest">
                  {org.name}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-sage-dark">
                  {org.subtitle}
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-forest-muted">
                  {org.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-tan-border/50">
                <a
                  href={org.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage px-4 py-2.5 text-sm font-bold text-paper transition-colors hover:bg-sage-dark"
                >
                  <span>{org.buttonLabel}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LessonSections } from "@/components/LessonSections";
import { ALL_LESSONS, getLessonBySlugs } from "@/data/lessons";

export function generateStaticParams() {
  return ALL_LESSONS.map((lesson) => ({
    grade: lesson.gradeSlug,
    lesson: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ grade: string; lesson: string }>;
}): Promise<Metadata> {
  const { grade, lesson: lessonSlug } = await params;
  const lesson = getLessonBySlugs(grade, lessonSlug);
  if (!lesson) return { title: "Lesson Not Found" };
  return {
    title: `${lesson.title} (${lesson.gradeLabel})`,
    description: lesson.shortDescription,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ grade: string; lesson: string }>;
}) {
  const { grade, lesson: lessonSlug } = await params;
  const lesson = getLessonBySlugs(grade, lessonSlug);
  if (!lesson) notFound();

  return (
    <div className="pb-16">
      {/* Top Lesson Banner */}
      <section className="border-b border-tan-border/70 bg-parchment/45 py-8 sm:py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/resources/${lesson.gradeSlug}`}
              className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2 text-sm font-bold text-paper shadow-xs transition-colors hover:bg-sage-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Grade-Level Lessons
            </Link>

            <span className="rounded-full bg-gold-soft px-3.5 py-1 text-xs font-bold text-wood">
              {lesson.gradeLabel} • Lesson {lesson.lessonNumber}
            </span>
          </div>

          <div className="stitched-panel mt-5 rounded-3xl p-6 sm:p-8">
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <h1 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
                  {lesson.title}
                </h1>
                <p className="mt-2.5 text-[17px] leading-relaxed text-forest-muted">
                  {lesson.shortDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {lesson.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-sage-soft px-3 py-1 text-xs font-bold text-sage-dark"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-4 flex justify-center">
                <div className="h-40 w-40 sm:h-44 sm:w-44 p-1">
                  <img
                    src={lesson.illustration}
                    alt={lesson.illustrationAlt}
                    className="h-full w-full object-contain watercolor-blend"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All 8 Ordered Lesson Sections */}
      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <LessonSections lesson={lesson} />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  FileText,
  PlayCircle,
} from "lucide-react";
import { BotanicalDivider } from "@/components/BotanicalDivider";
import { LessonCard } from "@/components/LessonCard";
import { GRADES, getGradeBySlug } from "@/data/grades";
import { getLessonsForGrade } from "@/data/lessons";

export function generateStaticParams() {
  return GRADES.map((grade) => ({ grade: grade.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ grade: string }>;
}): Promise<Metadata> {
  const { grade: gradeSlug } = await params;
  const grade = getGradeBySlug(gradeSlug);
  if (!grade) return { title: "Grade Not Found" };
  return {
    title: `${grade.name}: ${grade.theme}`,
    description: grade.shortDescription,
  };
}

export default async function GradePage({
  params,
}: {
  params: Promise<{ grade: string }>;
}) {
  const { grade: gradeSlug } = await params;
  const grade = getGradeBySlug(gradeSlug);
  if (!grade) notFound();

  const lessons = getLessonsForGrade(grade.slug);

  return (
    <div className="pb-16">
      {/* Grade Top Header */}
      <section className="border-b border-tan-border/70 bg-parchment/45 py-8 sm:py-11">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2 text-sm font-bold text-paper shadow-xs transition-colors hover:bg-sage-dark"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Grades
          </Link>

          <div className="stitched-panel mt-6 rounded-3xl p-6 sm:p-9">
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <h1 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
                  {grade.name}
                </h1>
                <p className="mt-1 font-serif text-xl italic text-sage-dark">
                  {grade.theme}
                </p>
                <p className="mt-3 text-[17px] leading-relaxed text-forest-muted">
                  {grade.shortDescription}
                </p>
                <div className="mt-4 inline-block rounded-xl border border-tan-border/80 bg-cream/90 px-4 py-2.5 text-sm text-forest-muted">
                  <span className="font-bold text-forest">Learning Focus: </span>
                  {grade.learningFocus}
                </div>
              </div>

              <div className="md:col-span-4 flex justify-center">
                <div className="h-44 w-44 sm:h-48 sm:w-48 p-1">
                  <img
                    src={grade.illustration}
                    alt={grade.illustrationAlt}
                    className="h-full w-full object-contain watercolor-blend"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Lesson Bundles */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <BotanicalDivider label="Complete Lesson Bundles" as="h2" />
        <p className="mx-auto mt-2 max-w-2xl text-center text-forest-muted">
          Click any lesson card or &ldquo;View Lesson&rdquo; button to open the
          complete teaching guide, Tennessee science standards, hands-on activity,
          and downloadable worksheet.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      </section>

      {/* More Grade Activities Table */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="farm-card overflow-hidden">
          <div className="border-b border-tan-border/70 bg-sage-wash/75 px-6 py-4">
            <h2 className="font-serif text-2xl font-bold text-forest">
              More {grade.name} Activities
            </h2>
            <p className="mt-0.5 text-sm text-forest-muted">
              Additional classroom extension ideas paired with matching printable sheets.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="border-b border-tan-border/70 bg-cream/80 text-xs font-bold uppercase tracking-wide text-wood">
                  <th className="px-6 py-3">Activity</th>
                  <th className="px-6 py-3">Matching Printable</th>
                  <th className="px-6 py-3 text-right">Related Lesson</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tan-border/50">
                {grade.moreActivities.map((item) => (
                  <tr
                    key={item.activity}
                    className="transition-colors hover:bg-cream/60"
                  >
                    <td className="px-6 py-3.5 font-semibold text-forest">
                      {item.activity}
                    </td>
                    <td className="px-6 py-3.5 text-forest-muted">
                      {item.matchingPrintable}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      {item.relatedLessonSlug && (
                        <Link
                          href={`/resources/${grade.slug}/${item.relatedLessonSlug}`}
                          className="text-sm font-bold text-sage-dark hover:underline"
                        >
                          Open Lesson →
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Books, Videos & Downloadable Printables */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Books & Reading */}
          <div className="farm-card p-6">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-forest">
              <BookOpen className="h-5 w-5 text-sage-dark" aria-hidden="true" />
              Books &amp; Reading
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {grade.books.map((book) => (
                <li key={book.title} className="border-b border-tan-border/40 pb-2.5 last:border-b-0 last:pb-0">
                  <a
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-sage-dark hover:underline inline-flex items-baseline gap-1"
                  >
                    <span>{book.title}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                  <span className="block text-xs text-forest-muted">
                    by {book.author}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Videos & Multimedia */}
          <div className="farm-card p-6">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-forest">
              <PlayCircle className="h-5 w-5 text-dusty-blue-dark" aria-hidden="true" />
              Videos &amp; Multimedia
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {grade.videos.map((vid) => (
                <li key={vid.title} className="border-b border-tan-border/40 pb-2.5 last:border-b-0 last:pb-0">
                  <a
                    href={vid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-dusty-blue-dark hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>{vid.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Downloadable Printables */}
          <div className="farm-card p-6">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-forest">
              <FileText className="h-5 w-5 text-wood" aria-hidden="true" />
              Downloadable Printables
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {grade.printables.map((pr) => (
                <li key={pr.title} className="border-b border-tan-border/40 pb-2.5 last:border-b-0 last:pb-0">
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-sage-dark hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>{pr.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

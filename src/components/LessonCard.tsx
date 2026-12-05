import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Lesson } from "@/data/types";

export function LessonCard({
  lesson,
  showGradeBadge = false,
}: {
  lesson: Lesson;
  showGradeBadge?: boolean;
}) {
  return (
    <Link
      href={`/resources/${lesson.gradeSlug}/${lesson.slug}`}
      className="farm-card farm-card-interactive group flex flex-col justify-between p-5"
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-wood">
            {showGradeBadge
              ? `${lesson.gradeLabel} • Lesson ${lesson.lessonNumber}`
              : `Lesson ${lesson.lessonNumber}`}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-muted">
            <Clock className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            {lesson.estimatedTime.split("(")[0].trim()}
          </span>
        </div>

        <div className="mx-auto mb-4 flex h-32 w-full items-center justify-center p-1">
          <img
            src={lesson.illustration}
            alt={lesson.illustrationAlt}
            className="h-full w-auto max-w-full object-contain watercolor-blend transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="font-serif text-xl font-bold leading-snug text-forest group-hover:text-sage-dark">
          {lesson.title}
        </h3>

        <p className="mt-2 text-[15px] leading-relaxed text-forest-muted">
          {lesson.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-tan-border/50 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {lesson.topics.slice(0, 2).map((topic) => (
            <span
              key={topic}
              className="rounded-md bg-sage-soft/75 px-2 py-0.5 text-xs font-semibold text-forest-muted"
            >
              {topic}
            </span>
          ))}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sage px-4 py-1.5 text-sm font-bold text-paper transition-colors group-hover:bg-sage-dark">
          View Lesson
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

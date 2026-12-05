import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GradeInfo } from "@/data/types";

export function GradeCard({
  grade,
  variant = "compact",
  lessonCount,
}: {
  grade: GradeInfo;
  variant?: "compact" | "detailed";
  lessonCount?: number;
}) {
  const accentRing =
    grade.accentTone === "dusty-blue"
      ? "hover:border-dusty-blue"
      : grade.accentTone === "gold"
      ? "hover:border-gold"
      : "hover:border-sage";

  if (variant === "compact") {
    return (
      <Link
        href={`/resources/${grade.slug}`}
        className={`farm-card farm-card-interactive ${accentRing} group flex flex-col items-center p-4 text-center`}
      >
        <div className="relative mb-3 flex h-28 w-28 items-center justify-center p-1">
          <img
            src={grade.illustration}
            alt={grade.illustrationAlt}
            className="h-full w-full object-contain watercolor-blend transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <h3 className="font-serif text-lg font-bold text-forest">
          {grade.name}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-forest-muted">
          {grade.theme}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-sage-soft px-3 py-1 text-xs font-bold text-sage-dark transition-colors group-hover:bg-sage group-hover:text-paper">
          Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/resources/${grade.slug}`}
      className={`farm-card farm-card-interactive ${accentRing} group flex flex-col justify-between p-6 text-center`}
    >
      <div>
        <div className="mx-auto mb-4 flex h-36 w-36 items-center justify-center p-1">
          <img
            src={grade.illustration}
            alt={grade.illustrationAlt}
            className="h-full w-full object-contain watercolor-blend transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <h3 className="font-serif text-2xl font-bold text-forest">
          {grade.name}
        </h3>
        <p className="mt-1 font-hand text-lg font-medium text-wood">
          {grade.theme}
        </p>
        <p className="mt-2.5 text-[15px] leading-relaxed text-forest-muted">
          {grade.shortDescription}
        </p>
      </div>

      <div className="mt-5 flex flex-col items-center gap-2.5">
        {typeof lessonCount === "number" && (
          <span className="rounded-full bg-parchment px-3 py-0.5 text-xs font-semibold text-forest-muted">
            {lessonCount} Complete Lesson Bundles
          </span>
        )}
        <span className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2 text-sm font-bold text-paper shadow-xs transition-colors group-hover:bg-sage-dark">
          Explore {grade.shortName}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

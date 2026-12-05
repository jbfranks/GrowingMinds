"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { GradeSlug, Lesson, TopicTag } from "@/data/types";
import { LessonCard } from "./LessonCard";

const TOPICS: TopicTag[] = [
  "Plants",
  "Soil",
  "Animals",
  "Pollination",
  "Food Systems",
  "Engineering",
  "Conservation",
];

const GRADE_OPTIONS: { value: GradeSlug | "all"; label: string }[] = [
  { value: "all", label: "All Grades (K–4)" },
  { value: "kindergarten", label: "Kindergarten" },
  { value: "first-grade", label: "First Grade" },
  { value: "second-grade", label: "Second Grade" },
  { value: "third-grade", label: "Third Grade" },
  { value: "fourth-grade", label: "Fourth Grade" },
];

export function ResourceSearch({ lessons }: { lessons: Lesson[] }) {
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<TopicTag | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<GradeSlug | "all">("all");

  const hasActiveFilter =
    query.trim().length > 0 || selectedTopic !== null || selectedGrade !== "all";

  const filtered = useMemo(() => {
    if (!hasActiveFilter) return [];
    const q = query.trim().toLowerCase();
    return lessons.filter((lesson) => {
      if (selectedGrade !== "all" && lesson.gradeSlug !== selectedGrade) {
        return false;
      }
      if (selectedTopic && !lesson.topics.includes(selectedTopic)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        lesson.title,
        lesson.shortDescription,
        lesson.gradeLabel,
        lesson.subjectArea,
        lesson.worksheet.title,
        ...lesson.topics,
        ...lesson.standards.map((s) => `${s.code} ${s.description}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [hasActiveFilter, lessons, query, selectedGrade, selectedTopic]);

  const clearAll = () => {
    setQuery("");
    setSelectedTopic(null);
    setSelectedGrade("all");
  };

  return (
    <section
      id="search"
      aria-label="Search lessons by topic or grade"
      className="stitched-panel rounded-2xl p-5 sm:p-7 scroll-mt-24"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold text-forest sm:text-2xl">
            Search Lessons &amp; Classroom Topics
          </h2>
          <p className="mt-0.5 text-sm text-forest-muted">
            Quickly filter all 31 lessons by keyword, science topic, or grade level.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="lesson-search-input" className="sr-only">
            Search lessons
          </label>
          <div className="relative flex-1 sm:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sage-dark"
              aria-hidden="true"
            />
            <input
              id="lesson-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plants, soil, bees, corn..."
              className="w-full rounded-full border border-tan-border bg-cream py-2 pl-10 pr-4 text-sm text-forest placeholder:text-forest-muted/70 focus:border-sage focus:bg-paper focus:outline-none"
            />
          </div>

          <label htmlFor="lesson-grade-filter" className="sr-only">
            Filter by grade
          </label>
          <select
            id="lesson-grade-filter"
            value={selectedGrade}
            onChange={(e) =>
              setSelectedGrade(e.target.value as GradeSlug | "all")
            }
            className="rounded-full border border-tan-border bg-cream px-4 py-2 text-sm font-semibold text-forest focus:border-sage focus:bg-paper focus:outline-none"
          >
            {GRADE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Topic Filter Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-wood mr-1">
          Topics:
        </span>
        {TOPICS.map((topic) => {
          const active = selectedTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(active ? null : topic)}
              aria-pressed={active}
              className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                active
                  ? "bg-sage text-paper shadow-xs"
                  : "border border-tan-border bg-cream text-forest-muted hover:border-sage hover:bg-sage-soft/70 hover:text-forest"
              }`}
            >
              {topic}
            </button>
          );
        })}

        {hasActiveFilter && (
          <button
            type="button"
            onClick={clearAll}
            className="ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-barn-red hover:bg-parchment"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>

      {/* Results Drawer */}
      {hasActiveFilter && (
        <div className="mt-6 border-t border-tan-border/70 pt-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-bold text-forest">
              {filtered.length}{" "}
              {filtered.length === 1 ? "matching lesson" : "matching lessons"}
            </p>
          </div>

          {filtered.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((lesson) => (
                <LessonCard
                  key={`${lesson.gradeSlug}-${lesson.slug}`}
                  lesson={lesson}
                  showGradeBadge
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-tan-border bg-cream/70 p-6 text-center">
              <p className="font-serif text-lg font-semibold text-forest">
                No lessons matched that exact filter.
              </p>
              <p className="mt-1 text-sm text-forest-muted">
                Try another keyword like &ldquo;soil&rdquo;, &ldquo;seed&rdquo;,
                &ldquo;bees&rdquo;, or clear filters to browse all five grade libraries below.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

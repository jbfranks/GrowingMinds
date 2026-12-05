"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  GraduationCap,
  ListChecks,
  Package,
  PlayCircle,
  Printer,
  Sparkles,
} from "lucide-react";
import type { Lesson } from "@/data/types";

const SECTION_LINKS = [
  { id: "section-1", label: "1. Overview" },
  { id: "section-2", label: "2. Standards" },
  { id: "section-3", label: "3. Materials" },
  { id: "section-4", label: "4. Instructions" },
  { id: "section-5", label: "5. Hands-On Activity" },
  { id: "section-6", label: "6. Worksheet" },
  { id: "section-7", label: "7. Assessment" },
  { id: "section-8", label: "8. Resources" },
];

export function LessonSections({ lesson }: { lesson: Lesson }) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isCollapsed = (id: string) => Boolean(collapsed[id]);

  return (
    <div className="space-y-6">
      {/* Quick Jump & Print Bar */}
      <div className="no-print farm-card p-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {SECTION_LINKS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full bg-cream px-3 py-1 text-xs font-bold text-forest-muted transition-colors hover:bg-sage-soft hover:text-forest"
              >
                {s.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-tan-border bg-paper px-3.5 py-1.5 text-xs font-bold text-forest transition-colors hover:border-sage hover:bg-sage-soft/60"
          >
            <Printer className="h-3.5 w-3.5 text-sage-dark" aria-hidden="true" />
            Print Lesson Plan
          </button>
        </div>
      </div>

      {/* 1. Lesson Overview */}
      <section id="section-1" className="farm-card overflow-hidden scroll-mt-24">
        <button
          type="button"
          onClick={() => toggle("s1")}
          aria-expanded={!isCollapsed("s1")}
          className="flex w-full items-center justify-between gap-3 bg-sage-wash/70 px-5 py-4 text-left sm:px-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-sm font-bold text-paper">
              1
            </span>
            <h2 className="font-serif text-xl font-bold text-forest">
              Lesson Overview
            </h2>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-forest-muted transition-transform ${
              isCollapsed("s1") ? "-rotate-90" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {!isCollapsed("s1") && (
          <div className="p-5 sm:p-6 space-y-5">
            <div className="grid gap-3 rounded-xl border border-tan-border/70 bg-cream/70 p-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-wood">
                  Grade Level
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-semibold text-forest">
                  <GraduationCap className="h-4 w-4 text-sage-dark" aria-hidden="true" />
                  {lesson.gradeLabel}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-wood">
                  Estimated Lesson Time
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-semibold text-forest">
                  <Clock className="h-4 w-4 text-sage-dark" aria-hidden="true" />
                  {lesson.estimatedTime}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-wood">
                  Subject Area
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-semibold text-forest">
                  <Sparkles className="h-4 w-4 text-sage-dark" aria-hidden="true" />
                  {lesson.subjectArea}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-forest">
                Lesson Summary
              </h3>
              <p className="mt-1.5 text-forest-muted leading-relaxed">
                {lesson.shortDescription}
              </p>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-forest">
                Learning Objectives
              </h3>
              <ul className="mt-2 space-y-2">
                {lesson.learningObjectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-forest-muted">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-sage-dark"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* 2. Tennessee Science Standards */}
      <section id="section-2" className="farm-card overflow-hidden scroll-mt-24">
        <button
          type="button"
          onClick={() => toggle("s2")}
          aria-expanded={!isCollapsed("s2")}
          className="flex w-full items-center justify-between gap-3 bg-sage-wash/70 px-5 py-4 text-left sm:px-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-sm font-bold text-paper">
              2
            </span>
            <h2 className="font-serif text-xl font-bold text-forest">
              Tennessee Science Standards
            </h2>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-forest-muted transition-transform ${
              isCollapsed("s2") ? "-rotate-90" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {!isCollapsed("s2") && (
          <div className="p-5 sm:p-6 space-y-4">
            {lesson.standards.map((std) => (
              <div
                key={std.code}
                className="rounded-xl border border-tan-border/80 bg-cream/60 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-dusty-blue-soft px-3 py-0.5 text-sm font-bold text-dusty-blue-dark">
                    Tennessee Standard {std.code}
                  </span>
                  <a
                    href={std.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-sage-dark hover:underline"
                  >
                    Official Tennessee Science Standards
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-2.5 font-semibold text-forest">
                  {std.description}
                </p>
                <p className="mt-1.5 text-sm text-forest-muted">
                  <span className="font-bold text-wood">How this lesson connects: </span>
                  {std.connection}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. Materials Needed */}
      <section id="section-3" className="farm-card overflow-hidden scroll-mt-24">
        <button
          type="button"
          onClick={() => toggle("s3")}
          aria-expanded={!isCollapsed("s3")}
          className="flex w-full items-center justify-between gap-3 bg-sage-wash/70 px-5 py-4 text-left sm:px-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-sm font-bold text-paper">
              3
            </span>
            <h2 className="font-serif text-xl font-bold text-forest">
              Materials Needed
            </h2>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-forest-muted transition-transform ${
              isCollapsed("s3") ? "-rotate-90" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {!isCollapsed("s3") && (
          <div className="p-5 sm:p-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-forest">
                <Package className="h-4 w-4 text-sage-dark" aria-hidden="true" />
                Classroom Supplies &amp; Quantities
              </h3>
              <ul className="mt-3 space-y-2 text-[15px] text-forest-muted">
                {lesson.materials.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gold bg-gold-soft/55 p-4">
              <h3 className="font-serif text-lg font-bold text-forest">
                Prepare Ahead of Time
              </h3>
              <ul className="mt-2.5 space-y-2 text-[15px] text-forest-muted">
                {lesson.materials.prepAhead.map((prep) => (
                  <li key={prep} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-wood"
                      aria-hidden="true"
                    />
                    <span>{prep}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* 4. Lesson Instructions */}
      <section id="section-4" className="farm-card overflow-hidden scroll-mt-24">
        <button
          type="button"
          onClick={() => toggle("s4")}
          aria-expanded={!isCollapsed("s4")}
          className="flex w-full items-center justify-between gap-3 bg-sage-wash/70 px-5 py-4 text-left sm:px-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-sm font-bold text-paper">
              4
            </span>
            <h2 className="font-serif text-xl font-bold text-forest">
              Lesson Instructions
            </h2>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-forest-muted transition-transform ${
              isCollapsed("s4") ? "-rotate-90" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {!isCollapsed("s4") && (
          <div className="p-5 sm:p-6 space-y-6">
            <div className="rounded-xl border border-tan-border bg-parchment/70 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-wood">
                Introduction &amp; Discussion Prompt
              </p>
              <p className="mt-1 font-serif italic text-forest">
                {lesson.instructions.introPrompt}
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-forest">
                <ListChecks className="h-4 w-4 text-sage-dark" aria-hidden="true" />
                Step-by-Step Teaching Sequence
              </h3>
              <ol className="mt-3 space-y-3">
                {lesson.instructions.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-soft text-xs font-bold text-sage-dark">
                      {index + 1}
                    </span>
                    <span className="text-forest-muted">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-tan-border/70 bg-cream/65 p-4">
                <h3 className="font-serif text-base font-bold text-forest">
                  Main Teaching Activities
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-forest-muted">
                  {lesson.instructions.teachingActivities.map((act) => (
                    <li key={act} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-tan-border/70 bg-dusty-blue-soft/45 p-4">
                <h3 className="font-serif text-base font-bold text-forest">
                  Questions Teachers Can Ask
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-forest-muted">
                  {lesson.instructions.guidingQuestions.map((q) => (
                    <li key={q} className="flex items-start gap-2">
                      <span className="font-bold text-dusty-blue-dark">?</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 5. Hands-On Activity */}
      <section id="section-5" className="farm-card overflow-hidden scroll-mt-24">
        <button
          type="button"
          onClick={() => toggle("s5")}
          aria-expanded={!isCollapsed("s5")}
          className="flex w-full items-center justify-between gap-3 bg-sage-wash/70 px-5 py-4 text-left sm:px-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-sm font-bold text-paper">
              5
            </span>
            <h2 className="font-serif text-xl font-bold text-forest">
              Hands-On Activity: {lesson.handsOnActivity.title}
            </h2>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-forest-muted transition-transform ${
              isCollapsed("s5") ? "-rotate-90" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {!isCollapsed("s5") && (
          <div className="p-5 sm:p-6 space-y-5">
            <p className="flex items-start gap-2.5 text-forest-muted">
              <FlaskConical
                className="mt-1 h-5 w-5 shrink-0 text-sage-dark"
                aria-hidden="true"
              />
              <span>{lesson.handsOnActivity.summary}</span>
            </p>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-tan-border/70 bg-cream/70 p-4">
                <h3 className="font-serif text-base font-bold text-forest">
                  Setup Instructions
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-forest-muted">
                  {lesson.handsOnActivity.setupInstructions.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-wood" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-tan-border/70 bg-cream/70 p-4">
                <h3 className="font-serif text-base font-bold text-forest">
                  Student Directions
                </h3>
                <ol className="mt-2 space-y-2 text-sm text-forest-muted">
                  {lesson.handsOnActivity.studentDirections.map((d, idx) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="font-bold text-sage-dark">{idx + 1}.</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="rounded-xl border border-sage/40 bg-sage-wash/60 p-4 space-y-2">
              <h3 className="font-serif text-base font-bold text-forest">
                Discussion &amp; Science Connection
              </h3>
              <p className="text-sm text-forest-muted">
                <span className="font-bold text-forest">Science Connection: </span>
                {lesson.handsOnActivity.scienceConnection}
              </p>
              <ul className="space-y-1 text-sm text-forest-muted pt-1">
                {lesson.handsOnActivity.discussionQuestions.map((dq) => (
                  <li key={dq}>• {dq}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* 6. Matching Student Worksheet */}
      <section id="section-6" className="farm-card overflow-hidden scroll-mt-24">
        <button
          type="button"
          onClick={() => toggle("s6")}
          aria-expanded={!isCollapsed("s6")}
          className="flex w-full items-center justify-between gap-3 bg-sage-wash/70 px-5 py-4 text-left sm:px-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-sm font-bold text-paper">
              6
            </span>
            <h2 className="font-serif text-xl font-bold text-forest">
              Matching Student Worksheet
            </h2>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-forest-muted transition-transform ${
              isCollapsed("s6") ? "-rotate-90" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {!isCollapsed("s6") && (
          <div className="p-5 sm:p-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-sage-dark" aria-hidden="true" />
                <h3 className="font-serif text-lg font-bold text-forest">
                  {lesson.worksheet.title}
                </h3>
              </div>
              <p className="text-sm text-forest-muted">
                <span className="font-bold text-forest">When to use it: </span>
                {lesson.worksheet.whenToUse}
              </p>
              <p className="text-xs text-forest-muted">
                Printable US Letter PDF • Ready for classroom copying
              </p>
            </div>

            <a
              href={lesson.worksheet.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="no-print inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-bold text-paper shadow-sm transition-colors hover:bg-sage-dark"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Worksheet
            </a>
          </div>
        )}
      </section>

      {/* 7. Assessment or Exit Ticket */}
      <section id="section-7" className="farm-card overflow-hidden scroll-mt-24">
        <button
          type="button"
          onClick={() => toggle("s7")}
          aria-expanded={!isCollapsed("s7")}
          className="flex w-full items-center justify-between gap-3 bg-sage-wash/70 px-5 py-4 text-left sm:px-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-sm font-bold text-paper">
              7
            </span>
            <h2 className="font-serif text-xl font-bold text-forest">
              Assessment or Exit Ticket
            </h2>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-forest-muted transition-transform ${
              isCollapsed("s7") ? "-rotate-90" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {!isCollapsed("s7") && (
          <div className="p-5 sm:p-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2.5 max-w-xl">
              <p className="flex items-center gap-2 font-semibold text-forest">
                <ClipboardCheck className="h-5 w-5 text-dusty-blue-dark" aria-hidden="true" />
                {lesson.assessment.prompt}
              </p>
              <ol className="space-y-1.5 text-sm text-forest-muted pl-1">
                {lesson.assessment.questions.map((q, idx) => (
                  <li key={q}>
                    <span className="font-bold text-forest">{idx + 1}. </span>
                    {q}
                  </li>
                ))}
              </ol>
            </div>

            <a
              href={lesson.assessment.exitTicketPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="no-print inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-dusty-blue px-6 py-3 text-sm font-bold text-paper shadow-sm transition-colors hover:bg-dusty-blue-dark"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Exit Ticket
            </a>
          </div>
        )}
      </section>

      {/* 8. Additional Resources */}
      <section id="section-8" className="farm-card overflow-hidden scroll-mt-24">
        <button
          type="button"
          onClick={() => toggle("s8")}
          aria-expanded={!isCollapsed("s8")}
          className="flex w-full items-center justify-between gap-3 bg-sage-wash/70 px-5 py-4 text-left sm:px-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-sm font-bold text-paper">
              8
            </span>
            <h2 className="font-serif text-xl font-bold text-forest">
              Additional Resources
            </h2>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-forest-muted transition-transform ${
              isCollapsed("s8") ? "-rotate-90" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {!isCollapsed("s8") && (
          <div className="p-5 sm:p-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-tan-border/70 bg-cream/65 p-4">
              <h3 className="flex items-center gap-2 font-serif text-base font-bold text-forest">
                <BookOpen className="h-4 w-4 text-sage-dark" aria-hidden="true" />
                Related Books
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                {lesson.additionalResources.books.map((b) => (
                  <li key={b.title}>
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-sage-dark hover:underline inline-flex items-baseline gap-1"
                    >
                      <span>{b.title}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                    <span className="block text-xs text-forest-muted">
                      by {b.author}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-tan-border/70 bg-cream/65 p-4">
              <h3 className="flex items-center gap-2 font-serif text-base font-bold text-forest">
                <PlayCircle className="h-4 w-4 text-dusty-blue-dark" aria-hidden="true" />
                Videos &amp; Games
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                {lesson.additionalResources.videos.map((v) => (
                  <li key={v.title}>
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-dusty-blue-dark hover:underline inline-flex items-center gap-1"
                    >
                      <span>{v.title}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-tan-border/70 bg-cream/65 p-4">
              <h3 className="flex items-center gap-2 font-serif text-base font-bold text-forest">
                <ExternalLink className="h-4 w-4 text-wood" aria-hidden="true" />
                Teacher Websites
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                {lesson.additionalResources.websites.map((w) => (
                  <li key={w.title}>
                    <a
                      href={w.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-sage-dark hover:underline inline-flex items-center gap-1"
                    >
                      <span>{w.title}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                    {w.description && (
                      <p className="text-xs text-forest-muted mt-0.5">
                        {w.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Bottom Navigation Buttons */}
      <div className="no-print flex flex-col items-center justify-between gap-3 pt-4 sm:flex-row">
        <Link
          href={`/resources/${lesson.gradeSlug}`}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-bold text-paper shadow-sm transition-colors hover:bg-sage-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Grade-Level Lessons
        </Link>

        <Link
          href="/resources"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-dusty-blue px-6 py-3 text-sm font-bold text-paper shadow-sm transition-colors hover:bg-dusty-blue-dark"
        >
          Back to All Resources
        </Link>
      </div>
    </div>
  );
}

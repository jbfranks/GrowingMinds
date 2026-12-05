import type { GradeSlug, Lesson } from "../types";
import { KINDERGARTEN_LESSONS } from "./kindergarten";
import { FIRST_GRADE_LESSONS } from "./firstGrade";
import { SECOND_GRADE_LESSONS } from "./secondGrade";
import { THIRD_GRADE_LESSONS } from "./thirdGrade";
import { FOURTH_GRADE_LESSONS } from "./fourthGrade";

export const ALL_LESSONS: Lesson[] = [
  ...KINDERGARTEN_LESSONS,
  ...FIRST_GRADE_LESSONS,
  ...SECOND_GRADE_LESSONS,
  ...THIRD_GRADE_LESSONS,
  ...FOURTH_GRADE_LESSONS,
];

export const LESSONS_BY_GRADE: Record<GradeSlug, Lesson[]> = {
  kindergarten: KINDERGARTEN_LESSONS,
  "first-grade": FIRST_GRADE_LESSONS,
  "second-grade": SECOND_GRADE_LESSONS,
  "third-grade": THIRD_GRADE_LESSONS,
  "fourth-grade": FOURTH_GRADE_LESSONS,
};

export function getLessonsForGrade(gradeSlug: string): Lesson[] {
  return LESSONS_BY_GRADE[gradeSlug as GradeSlug] ?? [];
}

export function getLessonBySlugs(
  gradeSlug: string,
  lessonSlug: string
): Lesson | undefined {
  return ALL_LESSONS.find(
    (lesson) => lesson.gradeSlug === gradeSlug && lesson.slug === lessonSlug
  );
}

export type GradeSlug =
  | "kindergarten"
  | "first-grade"
  | "second-grade"
  | "third-grade"
  | "fourth-grade";

export type TopicTag =
  | "Plants"
  | "Soil"
  | "Animals"
  | "Pollination"
  | "Food Systems"
  | "Engineering"
  | "Conservation";

export interface TennesseeStandard {
  code: string;
  description: string;
  connection: string;
  url: string;
}

export interface ExternalResource {
  title: string;
  url: string;
  kind: "website" | "video" | "book" | "printable";
  description?: string;
}

export interface BookResource {
  title: string;
  author: string;
  url: string;
  note?: string;
}

export type WorksheetLayoutKind =
  | "sorting-two-column"
  | "matching-columns"
  | "observation-journal"
  | "sequencing-four-step"
  | "five-senses-web"
  | "comparison-table"
  | "anatomy-diagram"
  | "soil-lab-table"
  | "food-web-map"
  | "engineering-blueprint"
  | "farm-planning-grid";

export interface WorksheetSpec {
  title: string;
  whenToUse: string;
  pdfPath: string;
  layout: WorksheetLayoutKind;
  studentDirections: string;
  prompts: string[];
  columns?: string[];
  rows?: string[];
  wordBank?: string[];
}

export interface Lesson {
  slug: string;
  gradeSlug: GradeSlug;
  gradeLabel: string;
  lessonNumber: number;
  title: string;
  estimatedTime: string;
  subjectArea: string;
  shortDescription: string;
  learningObjectives: string[];
  topics: TopicTag[];
  illustration: string;
  illustrationAlt: string;
  standards: TennesseeStandard[];
  materials: {
    items: string[];
    prepAhead: string[];
  };
  instructions: {
    introPrompt: string;
    steps: string[];
    teachingActivities: string[];
    guidingQuestions: string[];
  };
  handsOnActivity: {
    title: string;
    summary: string;
    setupInstructions: string[];
    studentDirections: string[];
    discussionQuestions: string[];
    scienceConnection: string;
  };
  worksheet: WorksheetSpec;
  assessment: {
    prompt: string;
    questions: string[];
    exitTicketPdfPath: string;
  };
  additionalResources: {
    books: BookResource[];
    videos: ExternalResource[];
    websites: ExternalResource[];
  };
}

export interface MoreActivity {
  activity: string;
  matchingPrintable: string;
  relatedLessonSlug?: string;
}

export interface GradeInfo {
  slug: GradeSlug;
  name: string;
  shortName: string;
  theme: string;
  shortDescription: string;
  learningFocus: string;
  illustration: string;
  illustrationAlt: string;
  accentTone: "sage" | "dusty-blue" | "gold";
  moreActivities: MoreActivity[];
  books: BookResource[];
  videos: ExternalResource[];
  printables: ExternalResource[];
}

export interface TeacherOrganization {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  buttonLabel: string;
  url: string;
  badge: string;
}

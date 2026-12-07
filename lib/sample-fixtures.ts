import type { PracticeTest, StudyNote, Subject } from "@/lib/types";

// Sample Subject, Sample Topic, and Preview Question fixtures for UI layout only.
// They contain no educational material. Replace them with owner-published content
// from the content source once it is connected.

export const subjects: Subject[] = [
  {
    slug: "sample-subject-a",
    name: "Sample Subject A",
    description: "Sample Subject for layout preview only.",
  },
  {
    slug: "sample-subject-b",
    name: "Sample Subject B",
    description: "Sample Subject for layout preview only.",
  },
  {
    slug: "sample-subject-c",
    name: "Sample Subject C",
    description: "Sample Subject for layout preview only.",
  },
];

export const studyNotes: StudyNote[] = [
  {
    id: "sample-topic-a1",
    subjectSlug: "sample-subject-a",
    title: "Sample Topic A1",
    readingMinutes: 10,
    completed: true,
  },
  {
    id: "sample-topic-a2",
    subjectSlug: "sample-subject-a",
    title: "Sample Topic A2",
    readingMinutes: 12,
    completed: false,
  },
  {
    id: "sample-topic-b1",
    subjectSlug: "sample-subject-b",
    title: "Sample Topic B1",
    readingMinutes: 8,
    completed: false,
  },
  {
    id: "sample-topic-c1",
    subjectSlug: "sample-subject-c",
    title: "Sample Topic C1",
    readingMinutes: 9,
    completed: true,
  },
];

export const practiceTests: PracticeTest[] = [
  {
    id: "sample-test-a1",
    subjectSlug: "sample-subject-a",
    title: "Preview Question Set A1",
    questionCount: 10,
    durationMinutes: 15,
    bestScore: null,
  },
  {
    id: "sample-test-b1",
    subjectSlug: "sample-subject-b",
    title: "Preview Question Set B1",
    questionCount: 10,
    durationMinutes: 15,
    bestScore: null,
  },
];

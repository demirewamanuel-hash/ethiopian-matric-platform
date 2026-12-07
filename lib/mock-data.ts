import type { PracticeTest, StudyNote, Subject } from "@/lib/types";

// Mock content for UI development only. Replace with Supabase-backed queries
// once the student data layer is integrated.

export const subjects: Subject[] = [
  {
    slug: "mathematics",
    name: "Mathematics",
    description: "Functions, limits, differentiation, and integration for the national exam.",
  },
  {
    slug: "physics",
    name: "Physics",
    description: "Mechanics, electricity, and the core laws that explain motion and energy.",
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    description: "Atomic structure, bonding, and reactions with worked examples.",
  },
  {
    slug: "biology",
    name: "Biology",
    description: "Cells, genetics, and living systems organized by exam topic.",
  },
  {
    slug: "english",
    name: "English",
    description: "Reading comprehension, grammar, and writing skills for the exam.",
  },
  {
    slug: "history",
    name: "History",
    description: "Ethiopian and world history organized into concise revision notes.",
  },
];

export const studyNotes: StudyNote[] = [
  {
    id: "math-functions",
    subjectSlug: "mathematics",
    title: "Functions and their graphs",
    readingMinutes: 14,
    completed: true,
  },
  {
    id: "math-limits",
    subjectSlug: "mathematics",
    title: "Limits and continuity",
    readingMinutes: 18,
    completed: true,
  },
  {
    id: "math-differentiation",
    subjectSlug: "mathematics",
    title: "Differentiation rules",
    readingMinutes: 20,
    completed: false,
  },
  {
    id: "math-integration",
    subjectSlug: "mathematics",
    title: "Integration basics",
    readingMinutes: 22,
    completed: false,
  },
  {
    id: "phys-kinematics",
    subjectSlug: "physics",
    title: "Kinematics",
    readingMinutes: 16,
    completed: true,
  },
  {
    id: "phys-newton",
    subjectSlug: "physics",
    title: "Newton's laws of motion",
    readingMinutes: 18,
    completed: false,
  },
  {
    id: "phys-circuits",
    subjectSlug: "physics",
    title: "Electric circuits",
    readingMinutes: 20,
    completed: false,
  },
  {
    id: "chem-atomic",
    subjectSlug: "chemistry",
    title: "Atomic structure",
    readingMinutes: 12,
    completed: true,
  },
  {
    id: "chem-bonding",
    subjectSlug: "chemistry",
    title: "Chemical bonding",
    readingMinutes: 15,
    completed: false,
  },
  {
    id: "bio-cells",
    subjectSlug: "biology",
    title: "Cell structure and function",
    readingMinutes: 14,
    completed: false,
  },
  {
    id: "bio-genetics",
    subjectSlug: "biology",
    title: "Genetics and heredity",
    readingMinutes: 18,
    completed: false,
  },
  {
    id: "eng-comprehension",
    subjectSlug: "english",
    title: "Reading comprehension strategies",
    readingMinutes: 12,
    completed: true,
  },
  {
    id: "eng-tenses",
    subjectSlug: "english",
    title: "Grammar: verb tenses",
    readingMinutes: 10,
    completed: false,
  },
];

export const practiceTests: PracticeTest[] = [
  {
    id: "math-test-functions",
    subjectSlug: "mathematics",
    title: "Functions and limits practice",
    questionCount: 10,
    durationMinutes: 20,
    bestScore: 70,
  },
  {
    id: "math-test-differentiation",
    subjectSlug: "mathematics",
    title: "Differentiation mock exam",
    questionCount: 20,
    durationMinutes: 40,
    bestScore: null,
  },
  {
    id: "phys-test-kinematics",
    subjectSlug: "physics",
    title: "Kinematics quiz",
    questionCount: 10,
    durationMinutes: 15,
    bestScore: 80,
  },
  {
    id: "chem-test-atomic",
    subjectSlug: "chemistry",
    title: "Atomic structure quiz",
    questionCount: 10,
    durationMinutes: 15,
    bestScore: null,
  },
  {
    id: "bio-test-cells",
    subjectSlug: "biology",
    title: "Cell biology mock exam",
    questionCount: 15,
    durationMinutes: 25,
    bestScore: null,
  },
  {
    id: "eng-test-comprehension",
    subjectSlug: "english",
    title: "Reading comprehension test",
    questionCount: 12,
    durationMinutes: 20,
    bestScore: 58,
  },
];

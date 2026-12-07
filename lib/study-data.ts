import { practiceTests, studyNotes, subjects } from "@/lib/sample-fixtures";
import type {
  OverallProgress,
  PracticeTest,
  StudyNote,
  Subject,
  SubjectProgress,
} from "@/lib/types";

const CONTINUE_STUDYING_LIMIT = 3;

function averageOf(values: number[]): number | null {
  if (values.length === 0) {
    return null;
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  return Math.round(total / values.length);
}

function recordedScores(tests: PracticeTest[]): number[] {
  return tests.flatMap((test) => (test.bestScore === null ? [] : [test.bestScore]));
}

export function getSubjectBySlug(slug: string): Subject | undefined {
  return subjects.find((subject) => subject.slug === slug);
}

export function getNotesForSubject(slug: string): StudyNote[] {
  return studyNotes.filter((note) => note.subjectSlug === slug);
}

export function getTestsForSubject(slug: string): PracticeTest[] {
  return practiceTests.filter((test) => test.subjectSlug === slug);
}

export function getNoteById(subjectSlug: string, noteId: string): StudyNote | undefined {
  return studyNotes.find((note) => note.subjectSlug === subjectSlug && note.id === noteId);
}

export function getTestById(subjectSlug: string, testId: string): PracticeTest | undefined {
  return practiceTests.find((test) => test.subjectSlug === subjectSlug && test.id === testId);
}

export function getSubjectProgress(subject: Subject): SubjectProgress {
  const notes = getNotesForSubject(subject.slug);
  const tests = getTestsForSubject(subject.slug);
  const notesCompleted = notes.filter((note) => note.completed).length;

  return {
    subject,
    notesTotal: notes.length,
    notesCompleted,
    testsTotal: tests.length,
    averageScore: averageOf(recordedScores(tests)),
    percentComplete: notes.length === 0 ? 0 : Math.round((notesCompleted / notes.length) * 100),
  };
}

export function getAllSubjectProgress(): SubjectProgress[] {
  return subjects.map((subject) => getSubjectProgress(subject));
}

export function getSubjectsToContinue(): SubjectProgress[] {
  return getAllSubjectProgress()
    .sort((a, b) => a.percentComplete - b.percentComplete)
    .slice(0, CONTINUE_STUDYING_LIMIT);
}

export function getOverallProgress(): OverallProgress {
  const allProgress = getAllSubjectProgress();

  return {
    subjectCount: subjects.length,
    notesTotal: allProgress.reduce((sum, item) => sum + item.notesTotal, 0),
    notesCompleted: allProgress.reduce((sum, item) => sum + item.notesCompleted, 0),
    averageScore: averageOf(recordedScores(practiceTests)),
  };
}

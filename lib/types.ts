export type Subject = {
  slug: string;
  name: string;
  description: string;
};

export type StudyNote = {
  id: string;
  subjectSlug: string;
  title: string;
  readingMinutes: number;
  completed: boolean;
};

export type PracticeTest = {
  id: string;
  subjectSlug: string;
  title: string;
  questionCount: number;
  durationMinutes: number;
  bestScore: number | null;
};

export type SubjectProgress = {
  subject: Subject;
  notesTotal: number;
  notesCompleted: number;
  testsTotal: number;
  averageScore: number | null;
  percentComplete: number;
};

export type OverallProgress = {
  subjectCount: number;
  notesTotal: number;
  notesCompleted: number;
  averageScore: number | null;
};

export type Grade = { slug: string; label: string };

export type Subject = { slug: string; name: string; gradeSlug: string };

export type Unit = { id: string; title: string; subjectSlug: string };

export type Topic = { id: string; title: string; unitId: string };

export type TestDefinition = {
  id: string;
  title: string;
  kind: "unit" | "mixed";
  unitId: string | null;
};

export type ProgressSummary = {
  topicsCompleted: number;
  topicsTotal: number;
  testsTaken: number;
  averageScore: number | null;
};

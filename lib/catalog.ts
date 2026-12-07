import type { Grade, Subject, TestDefinition, Topic, Unit } from "@/lib/types";

// Placeholder catalog for layout and routing only. It contains no curriculum,
// notes, questions, or answers. Replace these arrays with published content
// from the content source once it is connected.

export const grades: Grade[] = [{ slug: "grade-12", label: "Grade 12" }];

export const subjects: Subject[] = [
  { slug: "subject-a", name: "Placeholder Subject A", gradeSlug: "grade-12" },
  { slug: "subject-b", name: "Placeholder Subject B", gradeSlug: "grade-12" },
  { slug: "subject-c", name: "Placeholder Subject C", gradeSlug: "grade-12" },
];

export const units: Unit[] = [
  { id: "unit-a1", title: "Placeholder Unit A1", subjectSlug: "subject-a" },
  { id: "unit-a2", title: "Placeholder Unit A2", subjectSlug: "subject-a" },
  { id: "unit-b1", title: "Placeholder Unit B1", subjectSlug: "subject-b" },
];

export const topics: Topic[] = [
  { id: "topic-a1-1", title: "Placeholder Topic A1.1", unitId: "unit-a1" },
  { id: "topic-a1-2", title: "Placeholder Topic A1.2", unitId: "unit-a1" },
  { id: "topic-a2-1", title: "Placeholder Topic A2.1", unitId: "unit-a2" },
];

export const tests: TestDefinition[] = [
  { id: "test-unit-a1", title: "Placeholder Unit A1 Test", kind: "unit", unitId: "unit-a1" },
  { id: "test-unit-a2", title: "Placeholder Unit A2 Test", kind: "unit", unitId: "unit-a2" },
  { id: "test-mixed", title: "Placeholder Mixed Test", kind: "mixed", unitId: null },
];

export function getGrade(gradeSlug: string) {
  return grades.find((grade) => grade.slug === gradeSlug) ?? null;
}

export function getSubjectsForGrade(gradeSlug: string) {
  return subjects.filter((subject) => subject.gradeSlug === gradeSlug);
}

export function getUnitsForSubject(subjectSlug: string) {
  return units.filter((unit) => unit.subjectSlug === subjectSlug);
}

export function getTopicsForUnit(unitId: string) {
  return topics.filter((topic) => topic.unitId === unitId);
}

export function getTopicsForSubject(subjectSlug: string) {
  return getUnitsForSubject(subjectSlug).flatMap((unit) => getTopicsForUnit(unit.id));
}

export function getTest(testId: string) {
  return tests.find((test) => test.id === testId) ?? null;
}

export function getUnitTest(unitId: string) {
  return tests.find((test) => test.unitId === unitId) ?? null;
}

export function getMixedTest() {
  return tests.find((test) => test.kind === "mixed") ?? null;
}

export function resolveSubjectPath(gradeSlug: string, subjectSlug: string) {
  const grade = getGrade(gradeSlug);
  const subject = subjects.find(
    (item) => item.slug === subjectSlug && item.gradeSlug === gradeSlug,
  );
  return grade && subject ? { grade, subject } : null;
}

export function resolveUnitPath(gradeSlug: string, subjectSlug: string, unitId: string) {
  const path = resolveSubjectPath(gradeSlug, subjectSlug);
  const unit = units.find((item) => item.id === unitId && item.subjectSlug === subjectSlug);
  return path && unit ? { ...path, unit } : null;
}

export function resolveTopicPath(
  gradeSlug: string,
  subjectSlug: string,
  unitId: string,
  topicId: string,
) {
  const path = resolveUnitPath(gradeSlug, subjectSlug, unitId);
  if (!path) return null;

  const unitTopics = getTopicsForUnit(unitId);
  const index = unitTopics.findIndex((topic) => topic.id === topicId);
  if (index === -1) return null;

  return {
    ...path,
    topic: unitTopics[index],
    previous: unitTopics[index - 1] ?? null,
    next: unitTopics[index + 1] ?? null,
  };
}

export function getUnitContext(unitId: string) {
  const unit = units.find((item) => item.id === unitId);
  if (!unit) return null;
  const subject = subjects.find((item) => item.slug === unit.subjectSlug);
  return subject ? { unit, subject } : null;
}

export function getTopicContext(topicId: string) {
  const topic = topics.find((item) => item.id === topicId);
  if (!topic) return null;
  const unitContext = getUnitContext(topic.unitId);
  return unitContext ? { topic, ...unitContext } : null;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotesList } from "@/components/subjects/notes-list";
import { SubjectHeader } from "@/components/subjects/subject-header";
import { TestsList } from "@/components/subjects/tests-list";
import { subjects } from "@/lib/sample-fixtures";
import {
  getNotesForSubject,
  getSubjectBySlug,
  getSubjectProgress,
  getTestsForSubject,
} from "@/lib/study-data";

type SubjectPageProps = {
  params: Promise<{ subjectSlug: string }>;
};

export function generateStaticParams() {
  return subjects.map((subject) => ({ subjectSlug: subject.slug }));
}

export async function generateMetadata({ params }: SubjectPageProps): Promise<Metadata> {
  const { subjectSlug } = await params;
  const subject = getSubjectBySlug(subjectSlug);

  return { title: subject ? subject.name : "Subject not found" };
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { subjectSlug } = await params;
  const subject = getSubjectBySlug(subjectSlug);

  if (!subject) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-10">
      <SubjectHeader progress={getSubjectProgress(subject)} />
      <NotesList notes={getNotesForSubject(subject.slug)} />
      <TestsList tests={getTestsForSubject(subject.slug)} />
    </div>
  );
}

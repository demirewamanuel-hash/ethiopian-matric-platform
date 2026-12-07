import type { Metadata } from "next";
import { SubjectCard } from "@/components/subjects/subject-card";
import { getAllSubjectProgress } from "@/lib/study-data";

export const metadata: Metadata = {
  title: "Subjects",
};

export default function SubjectsPage() {
  const subjectProgress = getAllSubjectProgress();

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Subjects</h1>
        <p className="text-muted-foreground text-pretty">
          Choose a subject to read its study notes and take practice tests.
        </p>
      </header>

      {subjectProgress.length === 0 ? (
        <p className="text-muted-foreground">No subjects have been published yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjectProgress.map((progress) => (
            <li key={progress.subject.slug} className="flex">
              <SubjectCard progress={progress} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

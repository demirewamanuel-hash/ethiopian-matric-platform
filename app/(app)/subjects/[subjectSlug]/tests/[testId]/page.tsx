import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { getSubjectBySlug, getTestById } from "@/lib/study-data";

type TestPageProps = {
  params: Promise<{ subjectSlug: string; testId: string }>;
};

export async function generateMetadata({ params }: TestPageProps): Promise<Metadata> {
  const { subjectSlug, testId } = await params;
  const test = getTestById(subjectSlug, testId);

  return { title: test ? test.title : "Test not found" };
}

export default async function TestPage({ params }: TestPageProps) {
  const { subjectSlug, testId } = await params;
  const subject = getSubjectBySlug(subjectSlug);
  const test = getTestById(subjectSlug, testId);

  if (!subject || !test) {
    notFound();
  }

  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-8">
      <Link
        href={`/subjects/${subject.slug}`}
        className="w-fit text-sm text-muted-foreground underline-offset-4 hover:underline focus-visible:underline"
      >
        Back to {subject.name}
      </Link>

      <header className="flex flex-col gap-3">
        <Badge variant="outline" className="w-fit">
          Sample
        </Badge>
        <h1 className="text-2xl font-semibold tracking-tight text-balance">{test.title}</h1>
        <p className="text-sm text-muted-foreground">
          {test.questionCount} questions · {test.durationMinutes} min
        </p>
      </header>

      <div className="rounded-xl border border-dashed border-border bg-card p-6">
        <p className="text-muted-foreground text-pretty">
          No questions have been published for this test yet. Multiple-choice questions will appear here once
          the project owner publishes them.
        </p>
      </div>
    </article>
  );
}

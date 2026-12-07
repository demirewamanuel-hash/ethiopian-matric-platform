import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { getNoteById, getSubjectBySlug } from "@/lib/study-data";

type NotePageProps = {
  params: Promise<{ subjectSlug: string; noteId: string }>;
};

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { subjectSlug, noteId } = await params;
  const note = getNoteById(subjectSlug, noteId);

  return { title: note ? note.title : "Note not found" };
}

export default async function NotePage({ params }: NotePageProps) {
  const { subjectSlug, noteId } = await params;
  const subject = getSubjectBySlug(subjectSlug);
  const note = getNoteById(subjectSlug, noteId);

  if (!subject || !note) {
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
        <h1 className="text-2xl font-semibold tracking-tight text-balance">{note.title}</h1>
        <p className="text-sm text-muted-foreground">About {note.readingMinutes} min read</p>
      </header>

      <div className="rounded-xl border border-dashed border-border bg-card p-6">
        <p className="text-muted-foreground text-pretty">
          Reading content for this topic will appear here once the project owner publishes it.
        </p>
      </div>
    </article>
  );
}

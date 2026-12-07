import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { StudyNote } from "@/lib/types";

type NotesListProps = {
  notes: StudyNote[];
};

export function NotesList({ notes }: NotesListProps) {
  return (
    <section aria-labelledby="notes-heading" className="flex flex-col gap-4">
      <h2 id="notes-heading" className="text-lg font-semibold">
        Study notes
      </h2>

      {notes.length === 0 ? (
        <p className="text-muted-foreground">No study notes have been published for this subject yet.</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {notes.map((note) => (
            <li key={note.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="flex flex-col gap-1">
                <Link
                  href={`/subjects/${note.subjectSlug}/notes/${note.id}`}
                  className="w-fit font-medium underline-offset-4 hover:underline focus-visible:underline"
                >
                  {note.title}
                </Link>
                <span className="text-sm text-muted-foreground">About {note.readingMinutes} min read</span>
              </div>
              <Badge variant={note.completed ? "default" : "outline"}>
                {note.completed ? "Read" : "Not started"}
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

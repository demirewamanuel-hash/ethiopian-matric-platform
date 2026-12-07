import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { PracticeTest } from "@/lib/types";

type TestsListProps = {
  tests: PracticeTest[];
};

export function TestsList({ tests }: TestsListProps) {
  return (
    <section aria-labelledby="tests-heading" className="flex flex-col gap-4">
      <h2 id="tests-heading" className="text-lg font-semibold">
        Practice tests
      </h2>

      {tests.length === 0 ? (
        <p className="text-muted-foreground">No practice tests have been published for this subject yet.</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {tests.map((test) => (
            <li key={test.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="flex flex-col gap-1">
                <Link
                  href={`/subjects/${test.subjectSlug}/tests/${test.id}`}
                  className="w-fit font-medium underline-offset-4 hover:underline focus-visible:underline"
                >
                  {test.title}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {test.questionCount} questions · {test.durationMinutes} min
                </span>
              </div>
              {test.bestScore === null ? (
                <Badge variant="outline">Not attempted</Badge>
              ) : (
                <Badge variant="accent">Best {test.bestScore}%</Badge>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

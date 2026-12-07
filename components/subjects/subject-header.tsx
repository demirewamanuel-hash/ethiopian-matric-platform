import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import type { SubjectProgress } from "@/lib/types";

type SubjectHeaderProps = {
  progress: SubjectProgress;
};

export function SubjectHeader({ progress }: SubjectHeaderProps) {
  const { subject, notesCompleted, notesTotal, testsTotal, averageScore, percentComplete } =
    progress;
  const scoreSummary = averageScore === null ? "no scores yet" : `average score ${averageScore}%`;

  return (
    <header className="flex flex-col gap-4">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm text-muted-foreground">
          <li>
            <Link href="/subjects" className="underline-offset-4 hover:text-foreground hover:underline">
              Subjects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {subject.name}
          </li>
        </ol>
      </nav>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">{subject.name}</h1>
        <p className="max-w-2xl text-muted-foreground text-pretty">{subject.description}</p>
      </div>

      <div className="flex flex-col gap-2 sm:max-w-md">
        <Progress value={percentComplete} label={`${subject.name} notes read`} />
        <p className="text-sm text-muted-foreground">
          {notesCompleted} of {notesTotal} notes read · {testsTotal}{" "}
          {testsTotal === 1 ? "practice test" : "practice tests"} · {scoreSummary}
        </p>
      </div>
    </header>
  );
}

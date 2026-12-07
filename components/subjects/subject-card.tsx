import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { SubjectProgress } from "@/lib/types";

type SubjectCardProps = {
  progress: SubjectProgress;
};

export function SubjectCard({ progress }: SubjectCardProps) {
  const { subject, notesCompleted, notesTotal, testsTotal, percentComplete } = progress;

  return (
    <Link href={`/subjects/${subject.slug}`} className="group flex w-full rounded-xl">
      <Card className="flex w-full flex-col gap-4 p-5 transition-colors group-hover:border-primary/40">
        <div className="flex flex-col gap-1">
          <h3 className="text-base font-semibold text-balance">{subject.name}</h3>
          <p className="text-sm text-muted-foreground text-pretty">{subject.description}</p>
        </div>
        <div className="mt-auto flex flex-col gap-2">
          <Progress value={percentComplete} label={`${subject.name} notes read`} />
          <p className="text-sm text-muted-foreground">
            {notesCompleted} of {notesTotal} notes read · {testsTotal}{" "}
            {testsTotal === 1 ? "practice test" : "practice tests"}
          </p>
        </div>
      </Card>
    </Link>
  );
}

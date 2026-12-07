import type { Metadata } from "next";
import { ProgressOverview } from "@/components/dashboard/progress-overview";
import { SubjectCard } from "@/components/subjects/subject-card";
import { getOverallProgress, getSubjectsToContinue } from "@/lib/study-data";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  const overallProgress = getOverallProgress();
  const continueItems = getSubjectsToContinue();

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">Your study dashboard</h1>
        <p className="text-muted-foreground text-pretty">
          Review your notes and practice tests.
        </p>
      </header>

      <ProgressOverview progress={overallProgress} />

      <section aria-labelledby="continue-heading" className="flex flex-col gap-4">
        <h2 id="continue-heading" className="text-lg font-semibold">
          Continue studying
        </h2>
        {continueItems.length === 0 ? (
          <p className="text-muted-foreground">No subjects have been published yet.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {continueItems.map((progress) => (
              <li key={progress.subject.slug} className="flex">
                <SubjectCard progress={progress} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

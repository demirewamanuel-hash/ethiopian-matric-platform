import Link from "next/link";
import { CourseLinkCard } from "@/components/courses/course-link-card";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getSubjectsForGrade, grades } from "@/lib/catalog";
import { formatCount } from "@/lib/format";

const features = [
  {
    title: "Notes by topic",
    description: "Study notes are arranged by grade, subject, unit, and topic so you can work in order.",
  },
  {
    title: "Practice by topic",
    description: "Answer questions for a single topic, a whole unit, or a mixed set.",
  },
  {
    title: "Review your results",
    description: "See your scores and go back over each answer after a test.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-medium text-primary">Ethiopian Matric exam preparation</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Study each topic in order, then test what you know.
          </h1>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">
            Matric Prep organizes notes and practice tests by grade, subject, unit, and topic, so you
            always know what to revise next.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/register" className={buttonVariants()}>
              Create an account
            </Link>
            <Link href="/login" className={buttonVariants({ variant: "outline" })}>
              Log in
            </Link>
          </div>
        </div>

        <Card className="flex flex-col gap-5">
          <h2 className="text-lg font-semibold">What you will find</h2>
          <ul className="flex flex-col gap-4">
            {features.map((feature) => (
              <li key={feature.title} className="flex flex-col gap-1">
                <span className="font-medium">{feature.title}</span>
                <span className="text-sm text-muted-foreground">{feature.description}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section aria-labelledby="grades-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-col gap-2">
          <h2 id="grades-heading" className="text-2xl font-semibold tracking-tight">
            Grades and subjects
          </h2>
          <p className="text-muted-foreground">
            Subjects are added by the content team. Each grade lists the subjects published so far.
          </p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {grades.map((grade) => (
            <li key={grade.slug}>
              <CourseLinkCard
                href={`/courses/${grade.slug}`}
                title={grade.label}
                meta={formatCount(getSubjectsForGrade(grade.slug).length, "subject")}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Card className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">Start with your grade</h2>
            <p className="text-muted-foreground">Create an account to save your progress and bookmarks.</p>
          </div>
          <Link href="/register" className={buttonVariants()}>
            Create an account
          </Link>
        </Card>
      </section>
    </>
  );
}

import Link from "next/link";
import { CourseLinkCard } from "@/components/courses/course-link-card";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getSubjectsForGrade, grades } from "@/lib/catalog";
import { formatCount } from "@/lib/format";

const howItWorks = [
  {
    title: "Choose your grade and subject",
    description: "Browse the grades and subjects published so far.",
  },
  {
    title: "Study the notes in order",
    description: "Read each unit and topic, then mark it as done to track your progress.",
  },
  {
    title: "Practise and review",
    description: "Answer multiple-choice questions by topic, by unit, or in a mixed test, then review every answer.",
  },
];

const notesAndPractice = [
  {
    title: "Study notes",
    description: "Notes are arranged by grade, subject, unit, and topic so you can work in order.",
  },
  {
    title: "Multiple-choice practice",
    description: "Practise a single topic, a whole unit, or a mixed set of questions.",
  },
];

const benefits = [
  {
    title: "Less time searching",
    description: "Notes and questions are gathered in one place, so you spend your time revising.",
  },
  {
    title: "Clear progress",
    description: "See which topics you have completed and which scores need more revision.",
  },
  {
    title: "Study on any device",
    description: "The layout adapts to phones, tablets, and desktops.",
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
            Matric Prep organizes study notes and multiple-choice practice by grade, subject, unit,
            and topic, so you always know what to revise next.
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
            {notesAndPractice.map((feature) => (
              <li key={feature.title} className="flex flex-col gap-1">
                <span className="font-medium">{feature.title}</span>
                <span className="text-sm text-muted-foreground">{feature.description}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section aria-labelledby="how-it-works-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <h2 id="how-it-works-heading" className="text-2xl font-semibold tracking-tight">
            How the platform works
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Three steps from choosing a subject to checking your answers.
          </p>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {howItWorks.map((step) => (
            <li key={step.title}>
              <Card className="flex h-full flex-col gap-2">
                <span className="font-medium">{step.title}</span>
                <span className="text-sm text-muted-foreground">{step.description}</span>
              </Card>
            </li>
          ))}
        </ol>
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

      <section aria-labelledby="benefits-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 id="benefits-heading" className="mb-6 text-2xl font-semibold tracking-tight">
          Why students use Matric Prep
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {benefits.map((benefit) => (
            <li key={benefit.title}>
              <Card className="flex h-full flex-col gap-2">
                <span className="font-medium">{benefit.title}</span>
                <span className="text-sm text-muted-foreground">{benefit.description}</span>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Card className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">Start with your grade</h2>
            <p className="text-muted-foreground">
              Create an account to save your progress and bookmarks.
            </p>
          </div>
          <Link href="/register" className={buttonVariants()}>
            Create an account
          </Link>
        </Card>
      </section>
    </>
  );
}

import { notFound } from "next/navigation";
import { CourseLinkCard } from "@/components/courses/course-link-card";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { getGrade, getSubjectsForGrade } from "@/lib/catalog";
import { formatCount } from "@/lib/format";

type GradePageProps = { params: Promise<{ gradeSlug: string }> };

export default async function GradePage({ params }: GradePageProps) {
  const { gradeSlug } = await params;
  const grade = getGrade(gradeSlug);
  if (!grade) notFound();

  const subjects = getSubjectsForGrade(grade.slug);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        breadcrumbs={[{ label: "My Courses", href: "/courses" }, { label: grade.label }]}
        title={grade.label}
        description="Subjects published for this grade."
      />
      {subjects.length === 0 ? (
        <EmptyState
          title="No subjects yet"
          description="Subjects for this grade have not been published."
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {subjects.map((subject) => (
            <li key={subject.slug}>
              <CourseLinkCard
                href={`/courses/${grade.slug}/${subject.slug}`}
                title={subject.name}
                meta={formatCount(getSubjectsForGrade(grade.slug).length > 0 ? 1 : 0, "subject")}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

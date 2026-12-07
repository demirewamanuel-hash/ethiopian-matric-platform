import { CourseLinkCard } from "@/components/courses/course-link-card";
import { PageHeader } from "@/components/layout/page-header";
import { getSubjectsForGrade, grades } from "@/lib/catalog";
import { formatCount } from "@/lib/format";

export default function CoursesPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="My Courses"
        description="Choose a grade, then a subject, to open its units and topics."
      />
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
    </div>
  );
}

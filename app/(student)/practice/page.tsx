import { CourseLinkCard } from "@/components/courses/course-link-card";
import { PageHeader } from "@/components/layout/page-header";
import { getMixedTest, getUnitTest, subjects, units } from "@/lib/catalog";

export default function PracticePage() {
  const mixedTest = getMixedTest();

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Practice & Tests"
        description="Practise one unit at a time, or take a mixed test across units."
      />

      {mixedTest && (
        <section aria-labelledby="mixed-heading" className="flex flex-col gap-4">
          <h2 id="mixed-heading" className="text-xl font-semibold tracking-tight">
            Mixed test
          </h2>
          <CourseLinkCard href="/practice/mixed" title={mixedTest.title} />
        </section>
      )}

      {subjects.map((subject) => {
        const subjectUnits = units.filter((unit) => unit.subjectSlug === subject.slug);
        return (
          <section key={subject.slug} aria-labelledby={`${subject.slug}-units`} className="flex flex-col gap-4">
            <h2 id={`${subject.slug}-units`} className="text-xl font-semibold tracking-tight">
              {subject.name}
            </h2>
            <ul className="grid gap-4">
              {subjectUnits.map((unit) => {
                const test = getUnitTest(unit.id);
                return (
                  <li key={unit.id}>
                    <CourseLinkCard
                      href={`/practice/units/${unit.id}`}
                      title={unit.title}
                      meta={test ? test.title : "No questions published yet"}
                    />
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

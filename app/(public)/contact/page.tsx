import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageHeader title="Contact" description="Ways to reach the Matric Prep team." />
      <EmptyState
        title="Contact details not published yet"
        description="Support email and contact channels will be listed here before launch."
      />
    </div>
  );
}

import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageHeader title="Privacy policy" />
      <EmptyState
        title="Policy text pending review"
        description="This page will explain what student data is collected, how it is stored, and how it is used."
      />
    </div>
  );
}

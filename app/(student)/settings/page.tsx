import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Settings" description="Account and display preferences." />
      <EmptyState
        title="Settings not available yet"
        description="Account settings will be available once sign-in is connected."
      />
    </div>
  );
}

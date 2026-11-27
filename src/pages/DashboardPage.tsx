import { Link } from "react-router-dom";
import { Plus, Target } from "lucide-react";
import { useData } from "@/hooks/useData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useRetry } from "@/hooks/useRetry";
import { getRecentActivity } from "@/lib/activity";
import { greeting } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { PageHeader, SectionHeader } from "@/components/layout/PageHeader";
import { StatGrid, StatGridSkeleton } from "@/components/dashboard/StatGrid";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { GoalGrid, GoalGridSkeleton } from "@/components/goals/GoalGrid";
import { useGoalModals } from "@/components/goals/useGoalModals";

export default function DashboardPage() {
  useDocumentTitle("Dashboard");
  const { status, folders, tasks } = useData();
  const goalModals = useGoalModals();
  const retry = useRetry();

  const newGoal = (
    <Button icon={<Plus className="h-4 w-4" strokeWidth={2} />} onClick={goalModals.openCreate}>
      New Goal
    </Button>
  );

  let body;
  if (status === "loading") {
    body = (
      <div className="space-y-8">
        <StatGridSkeleton />
        <GoalGridSkeleton count={4} columns="two" />
      </div>
    );
  } else if (status === "error") {
    body = <ErrorState onRetry={retry} />;
  } else if (folders.length === 0) {
    body = (
      <EmptyState
        icon={<Target className="h-6 w-6" strokeWidth={1.75} />}
        title="Belum ada goal"
        description="Buat goal pertamamu, lalu tambahkan tugas-tugas kecil untuk mencapainya. Progresmu akan dihitung otomatis."
        action={newGoal}
      />
    );
  } else {
    const ordered = [...folders].sort((a, b) => a.sortOrder - b.sortOrder).slice(0, 6);
    body = (
      <>
        <StatGrid folders={folders} tasks={tasks} />
        <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
          <section>
            <SectionHeader
              title="My Goals"
              action={
                <Link to="/goals" className="rounded-md text-sm font-medium text-primary-ink transition-colors duration-150 ease-soft hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary">
                  View all
                </Link>
              }
            />
            <GoalGrid folders={ordered} tasks={tasks} modals={goalModals} columns="two" />
          </section>
          <section>
            <SectionHeader title="Recent Activity" />
            <RecentActivity items={getRecentActivity(folders, tasks, 6)} />
          </section>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Dashboard" description={`${greeting()}! Berikut ringkasan target kamu.`} actions={newGoal} />
      {body}
      {goalModals.element}
    </>
  );
}

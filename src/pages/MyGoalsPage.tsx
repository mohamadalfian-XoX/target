import { Plus, FolderOpen } from "lucide-react";
import { useData } from "@/hooks/useData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useRetry } from "@/hooks/useRetry";
import { overallProgress } from "@/lib/progress";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { PageHeader } from "@/components/layout/PageHeader";
import { GoalGrid, GoalGridSkeleton } from "@/components/goals/GoalGrid";
import { useGoalModals } from "@/components/goals/useGoalModals";

export default function MyGoalsPage() {
  useDocumentTitle("My Goals");
  const { status, folders, tasks } = useData();
  const goalModals = useGoalModals();
  const retry = useRetry();
  const progress = overallProgress(tasks);

  const newGoal = (
    <Button icon={<Plus className="h-4 w-4" strokeWidth={2} />} onClick={goalModals.openCreate}>
      New Goal
    </Button>
  );

  let body;
  if (status === "loading") body = <GoalGridSkeleton count={6} />;
  else if (status === "error") body = <ErrorState onRetry={retry} />;
  else if (folders.length === 0)
    body = (
      <EmptyState
        icon={<FolderOpen className="h-6 w-6" strokeWidth={1.75} />}
        title="Belum ada goal"
        description="Setiap goal adalah folder berisi daftar tugas. Mulai dengan satu goal, misalnya Olahraga atau Pendidikan."
        action={newGoal}
      />
    );
  else body = <GoalGrid folders={[...folders].sort((a, b) => a.sortOrder - b.sortOrder)} tasks={tasks} modals={goalModals} />;

  const description = status === "ready" && folders.length > 0 ? `${folders.length} goals · ${progress.percent}% tugas selesai` : "Semua tujuan pribadimu dalam satu tempat.";

  return (
    <>
      <PageHeader title="My Goals" description={description} actions={newGoal} />
      {body}
      {goalModals.element}
    </>
  );
}

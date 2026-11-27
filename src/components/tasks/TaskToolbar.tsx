import type { TaskFilter, TaskSort } from "@/types";
import { FILTER_LABEL, SORT_OPTIONS } from "@/lib/tasks";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { SelectMenu } from "@/components/ui/Menu";

interface TaskToolbarProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  counts: Record<TaskFilter, number>;
  sort: TaskSort;
  onSortChange: (sort: TaskSort) => void;
  sortOptions?: { value: TaskSort; label: string }[];
  /** Completed Tasks tidak butuh filter status. */
  hideFilter?: boolean;
}

/** Filter All / Pending / Completed (segmented control) dan sorting. */
export function TaskToolbar({ filter, onFilterChange, counts, sort, onSortChange, sortOptions = SORT_OPTIONS, hideFilter }: TaskToolbarProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      {hideFilter ? (
        <span />
      ) : (
        <SegmentedControl<TaskFilter>
          ariaLabel="Filter status tugas"
          value={filter}
          onChange={onFilterChange}
          options={(["all", "pending", "completed"] as TaskFilter[]).map((value) => ({ value, label: FILTER_LABEL[value], count: counts[value] }))}
        />
      )}
      <SelectMenu<TaskSort> value={sort} options={sortOptions} onChange={onSortChange} />
    </div>
  );
}

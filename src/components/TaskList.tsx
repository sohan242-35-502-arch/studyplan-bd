import { Check, RotateCcw, Trash2 } from 'lucide-react';
import type { EvaluatedTask, TaskFilter } from '../types/task';
import { formatHours, formatReadableDate } from '../utils/studyPlanner';

interface TaskListProps {
  tasks: EvaluatedTask[];
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  onToggleDone: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onResetSamples: () => void;
  counts: {
    all: number;
    active: number;
    done: number;
  };
}

export function TaskList({
  tasks,
  filter,
  onFilterChange,
  onToggleDone,
  onDeleteTask,
  onResetSamples,
  counts,
}: TaskListProps) {
  const filterTabs: { id: TaskFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'active', label: 'Active', count: counts.active },
    { id: 'done', label: 'Done', count: counts.done },
  ];

  return (
    <section
      id="sorted-tasks"
      aria-labelledby="priority-list-heading"
      className="rounded-xl border border-line bg-surface scroll-mt-20"
    >
      <div className="flex flex-col gap-4 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 id="priority-list-heading" className="text-lg font-bold text-ink">
            Priority queue
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Sorted highest first by effort hours ÷ days left (min 1 day).
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter tasks"
          className="inline-flex self-start rounded-lg bg-canvas p-1 sm:self-auto"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onFilterChange(tab.id)}
                className={`min-h-[36px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-base font-semibold text-ink">
            {filter === 'done'
              ? 'No completed tasks yet'
              : filter === 'active'
                ? 'Everything is completed'
                : 'Your study list is empty'}
          </p>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted">
            {filter === 'done'
              ? 'Mark any task done to track your finished coursework here.'
              : filter === 'active'
                ? 'Add a new assignment or exam review task to plan your next block.'
                : 'Add a course task or load the 5 sample Dhaka university tasks.'}
          </p>
          {counts.all === 0 && (
            <button
              type="button"
              onClick={onResetSamples}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-canvas cursor-pointer"
            >
              Load 5 sample tasks
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-line" id="task-actions">
          {tasks.map((task, idx) => {
            const bandColor = task.done
              ? 'text-subtle'
              : task.priorityBand === 'Urgent'
                ? 'text-urgent'
                : task.priorityBand === 'High'
                  ? 'text-high'
                  : 'text-steady';

            const isTopActive = !task.done && idx === 0 && filter !== 'done';

            return (
              <li
                key={task.id}
                className={`p-5 transition-colors sm:px-6 ${
                  task.done ? 'bg-canvas/45' : isTopActive ? 'bg-accent-soft/45' : 'hover:bg-canvas/35'
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                      <span className="font-semibold text-ink">{task.course}</span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-semibold ${bandColor}`}>
                        {task.done ? 'Done' : task.priorityBand}
                      </span>
                      {isTopActive && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-accent">Top task today</span>
                        </>
                      )}
                      {task.isSample && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-subtle">sample data</span>
                        </>
                      )}
                    </div>

                    <h3
                      className={`mt-1.5 font-sans text-base font-semibold leading-snug ${
                        task.done ? 'text-subtle line-through' : 'text-ink'
                      }`}
                    >
                      {task.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted tabular-nums">
                      <span>Due {formatReadableDate(task.deadline)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{task.dueLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatHours(task.effortHours)} hrs effort</span>
                    </div>

                    <p className="mt-2 font-mono text-xs text-muted tabular-nums">
                      Reason: {task.reason}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-4 border-t border-line/70 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <p className="text-[11px] font-medium text-subtle">Priority</p>
                      <p
                        className={`font-mono text-xl font-semibold leading-tight tabular-nums ${
                          task.done ? 'text-subtle' : 'text-ink'
                        }`}
                      >
                        {task.priorityScore.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleDone(task.id)}
                        className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          task.done
                            ? 'border border-line bg-surface text-ink hover:bg-canvas'
                            : 'bg-ink text-white hover:bg-ink/85'
                        }`}
                      >
                        {task.done ? (
                          <>
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Undo</span>
                          </>
                        ) : (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Mark done</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-urgent/40 hover:text-urgent cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3.5 text-xs text-muted sm:px-6">
        <span>Tasks are stored in your browser (localStorage).</span>
        <button
          type="button"
          onClick={onResetSamples}
          className="font-semibold text-accent hover:underline cursor-pointer min-h-[36px] px-1"
        >
          Reset sample data
        </button>
      </div>
    </section>
  );
}

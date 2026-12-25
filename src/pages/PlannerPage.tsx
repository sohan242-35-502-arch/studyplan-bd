import { useState, type RefObject } from 'react';
import { Languages } from 'lucide-react';
import type { EvaluatedTask, TaskFilter } from '../types/task';
import { formatHours } from '../utils/studyPlanner';
import { AddTaskForm } from '../components/AddTaskForm';
import { TaskList } from '../components/TaskList';

interface PlannerPageProps {
  evaluatedTasks: EvaluatedTask[];
  topTask: EvaluatedTask | null;
  courseInputRef: RefObject<HTMLInputElement | null>;
  onAddTask: (task: {
    course: string;
    title: string;
    deadline: string;
    effortHours: number;
  }) => void;
  onToggleDone: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onResetSamples: () => void;
  onOpenBangla: () => void;
  onNavigateFeatures: () => void;
}

export function PlannerPage({
  evaluatedTasks,
  topTask,
  courseInputRef,
  onAddTask,
  onToggleDone,
  onDeleteTask,
  onResetSamples,
  onOpenBangla,
  onNavigateFeatures,
}: PlannerPageProps) {
  const [filter, setFilter] = useState<TaskFilter>('all');

  const activeTasks = evaluatedTasks.filter((t) => !t.done);
  const doneTasks = evaluatedTasks.filter((t) => t.done);
  const totalRemainingHours = activeTasks.reduce((sum, t) => sum + t.effortHours, 0);

  const visibleTasks =
    filter === 'active'
      ? activeTasks
      : filter === 'done'
        ? doneTasks
        : evaluatedTasks;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-14">
      <div className="mb-6 flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-muted">
            Dhaka university coursework planner · No login required
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Study priorities for today
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Add courses, deadlines, and effort hours. Every task is ranked by{' '}
            <span className="font-mono text-xs font-medium text-ink sm:text-sm">
              effort ÷ days left
            </span>{' '}
            (minimum 1 day) with the exact reason shown.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center shrink-0">
          <button
            id="bangla-top-task-button"
            type="button"
            onClick={onOpenBangla}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-accent bg-accent-soft px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white active:scale-[0.98] whitespace-nowrap cursor-pointer font-bangla focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>বাংলায় আজকের শীর্ষ কাজ</span>
          </button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-line bg-surface p-5 sm:grid-cols-3 sm:gap-6 sm:px-6">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted">Top priority right now</p>
          {topTask ? (
            <>
              <p className="mt-1 truncate text-base font-semibold text-ink">
                {topTask.title}
              </p>
              <p className="mt-0.5 text-xs text-muted tabular-nums">
                {topTask.course} · Score {topTask.priorityScore.toFixed(2)} · {topTask.dueLabel}
              </p>
            </>
          ) : (
            <p className="mt-1 text-base font-semibold text-accent">
              All tasks finished
            </p>
          )}
        </div>

        <div className="border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <p className="text-xs font-medium text-muted">Active workload</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-ink tabular-nums">
            {formatHours(totalRemainingHours)} hrs
          </p>
          <p className="mt-0.5 text-xs text-muted tabular-nums">
            Across {activeTasks.length} active {activeTasks.length === 1 ? 'task' : 'tasks'}
          </p>
        </div>

        <div className="border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <p className="text-xs font-medium text-muted">Completed</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-ink tabular-nums">
            {doneTasks.length} / {evaluatedTasks.length}
          </p>
          <button
            type="button"
            onClick={onNavigateFeatures}
            className="mt-0.5 text-xs font-semibold text-accent hover:underline cursor-pointer"
          >
            View F1–F4 testing guide
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:sticky lg:top-20">
          <AddTaskForm courseInputRef={courseInputRef} onAddTask={onAddTask} />
        </div>

        <div className="lg:col-span-8">
          <TaskList
            tasks={visibleTasks}
            filter={filter}
            onFilterChange={setFilter}
            onToggleDone={onToggleDone}
            onDeleteTask={onDeleteTask}
            onResetSamples={() => {
              setFilter('all');
              onResetSamples();
            }}
            counts={{
              all: evaluatedTasks.length,
              active: activeTasks.length,
              done: doneTasks.length,
            }}
          />
        </div>
      </div>
    </main>
  );
}

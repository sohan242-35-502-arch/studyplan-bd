import { useState, type FormEvent, type RefObject } from 'react';
import { AlertCircle, CheckCircle2, Plus } from 'lucide-react';
import type { TaskFormErrors, TaskFormInput } from '../types/task';
import { getTodayDateString, validateTaskInput } from '../utils/studyPlanner';

interface AddTaskFormProps {
  courseInputRef: RefObject<HTMLInputElement | null>;
  onAddTask: (task: {
    course: string;
    title: string;
    deadline: string;
    effortHours: number;
  }) => void;
}

export function AddTaskForm({ courseInputRef, onAddTask }: AddTaskFormProps) {
  const todayStr = getTodayDateString();
  const [form, setForm] = useState<TaskFormInput>({
    course: '',
    title: '',
    deadline: todayStr,
    effortHours: '',
  });
  const [errors, setErrors] = useState<TaskFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleFieldChange = (field: keyof TaskFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (successMessage) {
      setSuccessMessage(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const today = getTodayDateString();
    const validation = validateTaskInput(form, today);

    if (!validation.valid) {
      setErrors(validation.errors);
      setSuccessMessage(null);
      return;
    }

    const course = form.course.trim();
    const title = form.title.trim();

    onAddTask({
      course,
      title,
      deadline: form.deadline.trim(),
      effortHours: validation.effortNumber,
    });

    setErrors({});
    setForm({
      course: '',
      title: '',
      deadline: today,
      effortHours: '',
    });
    setSuccessMessage(`Added "${title}" to your priority queue.`);
  };

  return (
    <section
      id="add-task-form"
      aria-labelledby="add-task-heading"
      className="rounded-xl border border-line bg-surface p-5 sm:p-6 scroll-mt-20"
    >
      <div className="mb-4">
        <h2 id="add-task-heading" className="text-lg font-bold text-ink">
          Add study task
        </h2>
        <p className="mt-1 text-sm text-muted">
          Saved automatically in this browser. Priority updates as soon as you add it.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="task-course"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Course name
          </label>
          <input
            ref={courseInputRef}
            id="task-course"
            name="course"
            type="text"
            autoComplete="off"
            placeholder="e.g., CSE 221 or MAT 215"
            value={form.course}
            onChange={(e) => handleFieldChange('course', e.target.value)}
            aria-invalid={Boolean(errors.course)}
            aria-describedby={errors.course ? 'error-course' : undefined}
            className={`min-h-[44px] w-full rounded-lg border bg-surface px-3.5 text-sm text-ink placeholder:text-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30 ${
              errors.course ? 'border-urgent focus:border-urgent' : 'border-line focus:border-accent'
            }`}
          />
          {errors.course && (
            <p
              id="error-course"
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-urgent"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.course}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-title"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Task title
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            autoComplete="off"
            placeholder="e.g., Finish Lab 4 report"
            value={form.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'error-title' : undefined}
            className={`min-h-[44px] w-full rounded-lg border bg-surface px-3.5 text-sm text-ink placeholder:text-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30 ${
              errors.title ? 'border-urgent focus:border-urgent' : 'border-line focus:border-accent'
            }`}
          />
          {errors.title && (
            <p
              id="error-title"
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-urgent"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.title}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div>
            <label
              htmlFor="task-deadline"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Deadline
            </label>
            <input
              id="task-deadline"
              name="deadline"
              type="date"
              value={form.deadline}
              onChange={(e) => handleFieldChange('deadline', e.target.value)}
              aria-invalid={Boolean(errors.deadline)}
              aria-describedby={errors.deadline ? 'error-deadline' : undefined}
              className={`min-h-[44px] w-full rounded-lg border bg-surface px-3 text-sm text-ink font-mono tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30 ${
                errors.deadline
                  ? 'border-urgent focus:border-urgent'
                  : 'border-line focus:border-accent'
              }`}
            />
            {errors.deadline && (
              <p
                id="error-deadline"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-urgent"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.deadline}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="task-effort"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Effort (hours)
            </label>
            <input
              id="task-effort"
              name="effortHours"
              type="number"
              inputMode="decimal"
              step="0.5"
              placeholder="e.g., 3"
              value={form.effortHours}
              onChange={(e) => handleFieldChange('effortHours', e.target.value)}
              aria-invalid={Boolean(errors.effortHours)}
              aria-describedby={errors.effortHours ? 'error-effort' : undefined}
              className={`min-h-[44px] w-full rounded-lg border bg-surface px-3.5 text-sm text-ink font-mono tabular-nums placeholder:text-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30 ${
                errors.effortHours
                  ? 'border-urgent focus:border-urgent'
                  : 'border-line focus:border-accent'
              }`}
            />
            {errors.effortHours && (
              <p
                id="error-effort"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-urgent"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.effortHours}</span>
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Save task</span>
        </button>

        {successMessage && (
          <p
            role="status"
            aria-live="polite"
            className="flex items-start gap-2 rounded-lg bg-accent-soft px-3 py-2.5 text-xs font-medium text-accent"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{successMessage}</span>
          </p>
        )}
      </form>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';

interface FeaturesPageProps {
  onNavigate: (path: string) => void;
  onResetSamples: () => void;
  activeCount: number;
  doneCount: number;
  totalCount: number;
}

interface FeatureGuideItem {
  code: string;
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
  steps: string[];
}

const FEATURES: FeatureGuideItem[] = [
  {
    code: 'F1',
    title: 'Add a study task with validation',
    summary:
      'Enter a course name, task title, deadline date, and effort in hours. Rejects past deadlines and effort of 0 with inline error messages, and saves everything in browser localStorage.',
    href: '/app?focus=add',
    linkLabel: 'Open add task form',
    steps: [
      'Open /app and focus the "Add study task" form.',
      'Try submitting with yesterday as the deadline — verify an inline error rejects past deadlines.',
      'Try submitting with effort set to 0 — verify an inline error rejects 0 hours.',
      'Enter a valid task (for example, course "CSE 323", title "OS Scheduling Notes", tomorrow\'s date, effort "3") and click "Save task".',
      'Refresh the page and verify the newly added task is still saved in the browser.',
    ],
  },
  {
    code: 'F2',
    title: 'Tasks sorted by priority with visible reasons',
    summary:
      'Automatically ranks active tasks from highest to lowest score using Priority = effort hours ÷ days left (minimum 1 day). Displays the exact calculation reason under every task.',
    href: '/app#sorted-tasks',
    linkLabel: 'View priority queue',
    steps: [
      'Open /app and inspect the 5 preloaded tasks labeled "sample data".',
      'Confirm deadlines are calculated relative to today and scores follow effort hours ÷ days left (min 1 day).',
      'Read the "Reason:" line under each task to verify the exact days left, hours, and division result.',
      'Add a task due today with 6 hours of effort and confirm it moves to the top with a priority score of 6.00 (minimum 1 day used).',
    ],
  },
  {
    code: 'F3',
    title: 'Mark a task done (and undo or delete)',
    summary:
      'Complete tasks with one tap from the priority queue. Completed tasks move to the bottom with a "Done" label and strikethrough title, and persist across page reloads.',
    href: '/app#task-actions',
    linkLabel: 'Go to task actions',
    steps: [
      'On /app, click "Mark done" on the top task in the queue.',
      'Verify the task title shows a strikethrough, changes to "Done", and moves below active tasks.',
      'Switch to the "Done" tab to view completed tasks, or the "Active" tab to view remaining tasks.',
      'Click "Undo" to restore the task back into the priority-sorted active queue, then refresh to confirm persistence.',
    ],
  },
  {
    code: 'F4',
    title: 'Bangla button for today’s top task',
    summary:
      'Opens a clear Bangla summary dialog showing today’s highest-priority incomplete task, Bengali numerals, deadline, required hours, calculation reason, and quick "Mark done" button.',
    href: '/app?view=bangla',
    linkLabel: 'Open Bangla top task',
    steps: [
      'On /app, click the "বাংলায় আজকের শীর্ষ কাজ" button (or tap "বাংলা" in the mobile bottom bar).',
      'Verify the dialog displays today’s highest-priority active task in Bangla with course name, urgency, Bengali numerals, and reason.',
      'Click "কাজটি সম্পন্ন চিহ্নিত করুন" inside the dialog or close it, then reopen to confirm the next top active task updates automatically.',
      'If every task is marked done, verify the Bangla view displays a friendly all-tasks-completed message.',
    ],
  },
];

export function FeaturesPage({
  onNavigate,
  onResetSamples,
  activeCount,
  doneCount,
  totalCount,
}: FeaturesPageProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10 lg:px-8 lg:pb-16">
      <div className="border-b border-line pb-6">
        <p className="text-xs font-medium text-muted">
          Feature checklist · Verification guide
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Features F1–F4 and test steps
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          StudyPlan BD runs entirely in your browser with no login and no paid API keys. Use the
          links below to jump directly into each feature on <code className="font-mono text-xs text-ink">/app</code> and verify how it behaves.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted tabular-nums">
          <span>
            Current browser state: <strong className="text-ink">{totalCount}</strong> total
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-ink">{activeCount}</strong> active
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-ink">{doneCount}</strong> done
          </span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => {
              onResetSamples();
              onNavigate('/app');
            }}
            className="font-semibold text-accent hover:underline cursor-pointer"
          >
            Reset 5 sample tasks &amp; open /app
          </button>
        </div>
      </div>

      <div className="mt-8 divide-y divide-line rounded-xl border border-line bg-surface">
        {FEATURES.map((feature) => (
          <article key={feature.code} className="p-6 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold text-accent">
                  {feature.code}
                </p>
                <h2 className="mt-1 text-xl font-bold text-ink">{feature.title}</h2>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                  {feature.summary}
                </p>
              </div>

              <a
                href={feature.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(feature.href);
                }}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 self-start rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-ink/85 whitespace-nowrap"
              >
                <span>{feature.linkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold text-ink">Steps to test</p>
              <ol className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
                {feature.steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-mono text-xs font-semibold text-subtle tabular-nums pt-0.5 shrink-0">
                      {index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-muted">
          Priority formula: <span className="font-mono text-ink">effort hours ÷ max(1, days left)</span> · Sample tasks use deadlines relative to today.
        </p>
        <a
          href="/app"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/app');
          }}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover whitespace-nowrap"
        >
          <span>Open StudyPlan BD</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </main>
  );
}

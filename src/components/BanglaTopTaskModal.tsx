import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import type { EvaluatedTask } from '../types/task';
import { buildBanglaTopTaskSummary } from '../utils/studyPlanner';

interface BanglaTopTaskModalProps {
  open: boolean;
  topTask: EvaluatedTask | null;
  onClose: () => void;
  onMarkDone: (id: string) => void;
}

export function BanglaTopTaskModal({
  open,
  topTask,
  onClose,
  onMarkDone,
}: BanglaTopTaskModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const summary = topTask ? buildBanglaTopTaskSummary(topTask) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bangla-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-2xl border border-line bg-surface p-6 sm:rounded-2xl font-bangla"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="text-xs font-medium text-muted">
              আজকের শীর্ষ অগ্রাধিকার · StudyPlan BD
            </p>
            <h2
              id="bangla-modal-title"
              className="mt-1 text-xl font-bold text-ink font-bangla"
            >
              আজ সবার আগে কোন কাজ করবেন
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="flex min-h-[44px] min-w-[44px] -mr-2 -mt-2 items-center justify-center rounded-lg text-muted transition-colors hover:bg-canvas hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {summary && topTask ? (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
              <span className="font-semibold text-ink">{summary.courseLabel}</span>
              <span aria-hidden="true">·</span>
              <span
                className={`font-semibold ${
                  topTask.priorityBand === 'Urgent'
                    ? 'text-urgent'
                    : topTask.priorityBand === 'High'
                      ? 'text-high'
                      : 'text-steady'
                }`}
              >
                {summary.urgencyLabel}
              </span>
              {summary.isSample && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-xs text-subtle">sample data</span>
                </>
              )}
            </div>

            <p className="text-2xl font-bold leading-snug text-ink">
              {summary.headline}
            </p>

            <div className="space-y-1.5 border-y border-line py-4 text-sm text-muted">
              <p className="text-ink font-medium">{summary.dueText}</p>
              <p>{summary.effortText}</p>
              <p className="font-semibold text-ink">{summary.scoreText}</p>
              <p className="text-muted">{summary.reasonText}</p>
            </div>

            <p className="text-sm leading-relaxed text-muted">{summary.adviceText}</p>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  onMarkDone(topTask.id);
                }}
                className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>কাজটি সম্পন্ন চিহ্নিত করুন</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-canvas cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="text-lg font-semibold text-ink">
              অভিনন্দন! আজকের সব কাজ সম্পন্ন হয়েছে।
            </p>
            <p className="text-sm leading-relaxed text-muted">
              নতুন কোনো অ্যাসাইনমেন্ট বা পরীক্ষার প্রস্তুতি থাকলে তালিকায় যোগ করুন — অগ্রাধিকার
              অনুযায়ী আজকের শীর্ষ কাজ এখানে দেখা যাবে।
            </p>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[46px] w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer"
            >
              ঠিক আছে
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

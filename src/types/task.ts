export interface StudyTask {
  id: string;
  course: string;
  title: string;
  deadline: string; // YYYY-MM-DD in local calendar date
  effortHours: number;
  done: boolean;
  isSample: boolean;
  createdAt: string;
  completedAt?: string;
  banglaTitle?: string;
  banglaCourseNote?: string;
}

export type PriorityBand = 'Urgent' | 'High' | 'Steady';

export interface EvaluatedTask extends StudyTask {
  rawDaysLeft: number;
  effectiveDaysLeft: number;
  priorityScore: number;
  priorityBand: PriorityBand;
  reason: string;
  dueLabel: string;
}

export interface TaskFormInput {
  course: string;
  title: string;
  deadline: string;
  effortHours: string;
}

export interface TaskFormErrors {
  course?: string;
  title?: string;
  deadline?: string;
  effortHours?: string;
}

export type TaskFilter = 'all' | 'active' | 'done';

export interface BanglaTopTaskSummary {
  courseLabel: string;
  headline: string;
  urgencyLabel: string;
  dueText: string;
  effortText: string;
  scoreText: string;
  reasonText: string;
  adviceText: string;
  isSample: boolean;
}

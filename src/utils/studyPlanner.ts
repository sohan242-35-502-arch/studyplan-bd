import type {
  BanglaTopTaskSummary,
  EvaluatedTask,
  PriorityBand,
  StudyTask,
  TaskFormErrors,
  TaskFormInput,
} from '../types/task';

export const STORAGE_KEY = 'studyplan_bd_tasks_v1';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

const BANGLA_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

const ENGLISH_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function toBanglaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

export function formatHours(hours: number): string {
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1).replace(/\.0$/, '');
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function parseYmd(ymd: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const check = new Date(year, month - 1, day);
  if (
    check.getFullYear() !== year ||
    check.getMonth() !== month - 1 ||
    check.getDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function getTodayDateString(now: Date = new Date()): string {
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function addDaysToDateString(baseYmd: string, daysToAdd: number): string {
  const parsed = parseYmd(baseYmd);
  if (!parsed) return baseYmd;
  const target = new Date(parsed.year, parsed.month - 1, parsed.day + daysToAdd);
  return `${target.getFullYear()}-${pad2(target.getMonth() + 1)}-${pad2(target.getDate())}`;
}

export function getDaysLeft(deadlineYmd: string, todayYmd: string = getTodayDateString()): number {
  const deadline = parseYmd(deadlineYmd);
  const today = parseYmd(todayYmd);
  if (!deadline || !today) return 0;
  const deadlineUtc = Date.UTC(deadline.year, deadline.month - 1, deadline.day);
  const todayUtc = Date.UTC(today.year, today.month - 1, today.day);
  return Math.round((deadlineUtc - todayUtc) / 86_400_000);
}

export function formatReadableDate(ymd: string): string {
  const parsed = parseYmd(ymd);
  if (!parsed) return ymd;
  return `${parsed.day} ${ENGLISH_MONTHS[parsed.month - 1]} ${parsed.year}`;
}

export function formatBanglaDate(ymd: string): string {
  const parsed = parseYmd(ymd);
  if (!parsed) return ymd;
  return `${toBanglaDigits(parsed.day)} ${BANGLA_MONTHS[parsed.month - 1]} ${toBanglaDigits(parsed.year)}`;
}

export function createSampleTasks(todayYmd: string = getTodayDateString()): StudyTask[] {
  const nowIso = new Date().toISOString();
  return [
    {
      id: 'sample-cse-221',
      course: 'CSE 221',
      title: 'Finish Graph Traversal Lab Report',
      deadline: addDaysToDateString(todayYmd, 1),
      effortHours: 4,
      done: false,
      isSample: true,
      createdAt: nowIso,
      banglaTitle: 'গ্রাফ ট্রাভার্সাল ল্যাব রিপোর্ট শেষ করুন',
      banglaCourseNote: 'সিএসই ২২১ (CSE 221)',
    },
    {
      id: 'sample-mat-215',
      course: 'MAT 215',
      title: 'Solve Eigenvalues Assignment Set',
      deadline: addDaysToDateString(todayYmd, 2),
      effortHours: 5,
      done: false,
      isSample: true,
      createdAt: nowIso,
      banglaTitle: 'আইগেনভ্যালু অ্যাসাইনমেন্ট সেট সমাধান করুন',
      banglaCourseNote: 'ম্যাট ২১৫ (MAT 215)',
    },
    {
      id: 'sample-eee-211',
      course: 'EEE 211',
      title: 'Review Karnaugh Map & Flip-Flops',
      deadline: addDaysToDateString(todayYmd, 3),
      effortHours: 3,
      done: false,
      isSample: true,
      createdAt: nowIso,
      banglaTitle: 'কার্নো ম্যাপ ও ফ্লিপ-ফ্লপ রিভিশন দিন',
      banglaCourseNote: 'ইইই ২১১ (EEE 211)',
    },
    {
      id: 'sample-eng-102',
      course: 'ENG 102',
      title: 'Draft Research Proposal Outline',
      deadline: addDaysToDateString(todayYmd, 5),
      effortHours: 4,
      done: false,
      isSample: true,
      createdAt: nowIso,
      banglaTitle: 'রিসার্চ প্রপোজালের খসড়া রূপরেখা তৈরি করুন',
      banglaCourseNote: 'ইংরেজি ১০২ (ENG 102)',
    },
    {
      id: 'sample-eco-101',
      course: 'ECO 101',
      title: 'Read Elasticity Chapter & Class Notes',
      deadline: addDaysToDateString(todayYmd, 7),
      effortHours: 2.5,
      done: false,
      isSample: true,
      createdAt: nowIso,
      banglaTitle: 'ইলাস্টিসিটি অধ্যায় ও ক্লাস নোট পড়ুন',
      banglaCourseNote: 'ইকোনমিক্স ১০১ (ECO 101)',
    },
  ];
}

export function loadTasksFromStorage(): StudyTask[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createSampleTasks();
      saveTasksToStorage(initial);
      return initial;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const initial = createSampleTasks();
      saveTasksToStorage(initial);
      return initial;
    }
    return parsed.filter(
      (item): item is StudyTask =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as StudyTask).id === 'string' &&
        typeof (item as StudyTask).course === 'string' &&
        typeof (item as StudyTask).title === 'string' &&
        typeof (item as StudyTask).deadline === 'string' &&
        typeof (item as StudyTask).effortHours === 'number' &&
        (item as StudyTask).effortHours > 0 &&
        typeof (item as StudyTask).done === 'boolean'
    );
  } catch {
    return createSampleTasks();
  }
}

export function saveTasksToStorage(tasks: StudyTask[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}

export function validateTaskInput(
  input: TaskFormInput,
  todayYmd: string = getTodayDateString()
): { errors: TaskFormErrors; valid: boolean; effortNumber: number } {
  const errors: TaskFormErrors = {};
  const course = input.course.trim();
  const title = input.title.trim();
  const deadline = input.deadline.trim();
  const effortStr = input.effortHours.trim();

  if (!course) {
    errors.course = 'Enter a course name (for example, CSE 221).';
  }

  if (!title) {
    errors.title = 'Enter a clear task title.';
  }

  if (!deadline) {
    errors.deadline = 'Choose a deadline date.';
  } else if (!parseYmd(deadline)) {
    errors.deadline = 'Enter a valid calendar date.';
  } else if (getDaysLeft(deadline, todayYmd) < 0) {
    errors.deadline = 'Past deadlines are not allowed. Choose today or a future date.';
  }

  const effortNumber = Number(effortStr);
  if (!effortStr || Number.isNaN(effortNumber) || !Number.isFinite(effortNumber)) {
    errors.effortHours = 'Enter effort in hours (for example, 2 or 3.5).';
  } else if (effortNumber === 0) {
    errors.effortHours = 'Effort cannot be 0 hours. Enter a value greater than 0.';
  } else if (effortNumber < 0) {
    errors.effortHours = 'Effort must be a positive number of hours.';
  } else if (effortNumber > 200) {
    errors.effortHours = 'Keep effort at 200 hours or less for a single study task.';
  }

  return {
    errors,
    valid: Object.keys(errors).length === 0,
    effortNumber,
  };
}

export function evaluateTask(
  task: StudyTask,
  todayYmd: string = getTodayDateString()
): EvaluatedTask {
  const rawDaysLeft = getDaysLeft(task.deadline, todayYmd);
  const effectiveDaysLeft = Math.max(1, rawDaysLeft);
  const priorityScore = task.effortHours / effectiveDaysLeft;

  let priorityBand: PriorityBand = 'Steady';
  if (priorityScore >= 2) {
    priorityBand = 'Urgent';
  } else if (priorityScore >= 1) {
    priorityBand = 'High';
  }

  const hrsLabel = formatHours(task.effortHours);
  const scoreLabel = priorityScore.toFixed(2);

  let dueLabel = '';
  let reason = '';

  if (rawDaysLeft < 0) {
    const overdueDays = Math.abs(rawDaysLeft);
    dueLabel = `${overdueDays}d overdue`;
    reason = `Past due (${overdueDays}d ago, minimum 1 day used): ${hrsLabel} h ÷ 1 d = ${scoreLabel} h/day`;
  } else if (rawDaysLeft === 0) {
    dueLabel = 'Due today';
    reason = `Due today (minimum 1 day used): ${hrsLabel} h ÷ 1 d = ${scoreLabel} h/day`;
  } else if (rawDaysLeft === 1) {
    dueLabel = 'Due tomorrow';
    reason = `1 day left: ${hrsLabel} h ÷ 1 d = ${scoreLabel} h/day`;
  } else {
    dueLabel = `${rawDaysLeft} days left`;
    reason = `${rawDaysLeft} days left: ${hrsLabel} h ÷ ${rawDaysLeft} d = ${scoreLabel} h/day`;
  }

  return {
    ...task,
    rawDaysLeft,
    effectiveDaysLeft,
    priorityScore,
    priorityBand,
    reason,
    dueLabel,
  };
}

export function sortEvaluatedTasks(tasks: EvaluatedTask[]): EvaluatedTask[] {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (!a.done) {
      if (Math.abs(b.priorityScore - a.priorityScore) > 0.0001) {
        return b.priorityScore - a.priorityScore;
      }
      if (a.rawDaysLeft !== b.rawDaysLeft) {
        return a.rawDaysLeft - b.rawDaysLeft;
      }
      if (b.effortHours !== a.effortHours) {
        return b.effortHours - a.effortHours;
      }
    }
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function buildBanglaTopTaskSummary(task: EvaluatedTask): BanglaTopTaskSummary {
  const bnEffort = toBanglaDigits(formatHours(task.effortHours));
  const bnEffectiveDays = toBanglaDigits(task.effectiveDaysLeft);
  const bnScore = toBanglaDigits(task.priorityScore.toFixed(2));
  const bnDate = formatBanglaDate(task.deadline);

  let urgencyLabel = 'নিয়মিত অগ্রাধিকার';
  let adviceText = 'আজ কিছুটা সময় বের করে কাজটি এগিয়ে রাখলে চাপ কম থাকবে।';
  if (task.priorityBand === 'Urgent') {
    urgencyLabel = 'জরুরি অগ্রাধিকার';
    adviceText = 'সময়ের তুলনায় কাজের চাপ বেশি। আজ সবার আগে এই কাজটি শুরু করুন।';
  } else if (task.priorityBand === 'High') {
    urgencyLabel = 'উচ্চ অগ্রাধিকার';
    adviceText = 'ডেডলাইন কাছেই আছে। আজ অন্তত প্রথম বড় অংশটি শেষ করে ফেলুন।';
  }

  let dueText = '';
  if (task.rawDaysLeft < 0) {
    dueText = `সময় পেরিয়ে গেছে (${toBanglaDigits(Math.abs(task.rawDaysLeft))} দিন আগে) · ${bnDate}`;
  } else if (task.rawDaysLeft === 0) {
    dueText = `আজই শেষ দিন · ${bnDate}`;
  } else if (task.rawDaysLeft === 1) {
    dueText = `আগামীকাল শেষ দিন (১ দিন বাকি) · ${bnDate}`;
  } else {
    dueText = `${toBanglaDigits(task.rawDaysLeft)} দিন বাকি · ${bnDate}`;
  }

  const minDayNote = task.rawDaysLeft <= 0 ? ' (ন্যূনতম ১ দিন ধরা হয়েছে)' : '';
  const reasonText = `কারণ: ${bnEffort} ঘণ্টা ÷ ${bnEffectiveDays} দিন${minDayNote} = ${bnScore} ঘণ্টা/দিন`;

  return {
    courseLabel: task.banglaCourseNote ?? task.course,
    headline: task.banglaTitle ?? task.title,
    urgencyLabel,
    dueText,
    effortText: `প্রয়োজনীয় সময়: ${bnEffort} ঘণ্টা`,
    scoreText: `অগ্রাধিকার স্কোর: ${bnScore}`,
    reasonText,
    adviceText,
    isSample: task.isSample,
  };
}

export function generateTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

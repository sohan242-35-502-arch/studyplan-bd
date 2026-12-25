/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { StudyTask } from './types/task';
import {
  createSampleTasks,
  evaluateTask,
  generateTaskId,
  getTodayDateString,
  loadTasksFromStorage,
  saveTasksToStorage,
  sortEvaluatedTasks,
} from './utils/studyPlanner';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { BanglaTopTaskModal } from './components/BanglaTopTaskModal';
import { PlannerPage } from './pages/PlannerPage';
import { FeaturesPage } from './pages/FeaturesPage';

function getNormalizedPath(pathname: string): string {
  if (pathname === '/features' || pathname === '/features/') return '/features';
  return '/app';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    getNormalizedPath(window.location.pathname)
  );
  const [tasks, setTasks] = useState<StudyTask[]>(() => loadTasksFromStorage());
  const [banglaOpen, setBanglaOpen] = useState(false);
  const courseInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const applyRouteEffects = useCallback((url: URL) => {
    const viewParam = url.searchParams.get('view');
    const focusParam = url.searchParams.get('focus');
    const hash = url.hash;

    if (viewParam === 'bangla') {
      setBanglaOpen(true);
    } else {
      setBanglaOpen(false);
    }

    if (focusParam === 'add') {
      window.setTimeout(() => {
        const el = document.getElementById('add-task-form');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        courseInputRef.current?.focus();
      }, 60);
    } else if (hash) {
      const targetId = hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, []);

  useEffect(() => {
    applyRouteEffects(new URL(window.location.href));

    const handlePopState = () => {
      setPathname(getNormalizedPath(window.location.pathname));
      applyRouteEffects(new URL(window.location.href));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [applyRouteEffects]);

  const navigate = useCallback(
    (target: string) => {
      const url = new URL(target, window.location.origin);
      window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
      const nextPath = getNormalizedPath(url.pathname);
      setPathname(nextPath);

      if (!url.hash && !url.searchParams.get('focus')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      applyRouteEffects(url);
    },
    [applyRouteEffects]
  );

  const todayYmd = getTodayDateString();

  const evaluatedTasks = useMemo(() => {
    return sortEvaluatedTasks(tasks.map((task) => evaluateTask(task, todayYmd)));
  }, [tasks, todayYmd]);

  const topTask = useMemo(() => {
    return evaluatedTasks.find((t) => !t.done) ?? null;
  }, [evaluatedTasks]);

  const activeCount = useMemo(
    () => evaluatedTasks.filter((t) => !t.done).length,
    [evaluatedTasks]
  );
  const doneCount = evaluatedTasks.length - activeCount;

  const handleAddTask = useCallback(
    (newTask: {
      course: string;
      title: string;
      deadline: string;
      effortHours: number;
    }) => {
      const created: StudyTask = {
        id: generateTaskId(),
        course: newTask.course,
        title: newTask.title,
        deadline: newTask.deadline,
        effortHours: newTask.effortHours,
        done: false,
        isSample: false,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [created, ...prev]);
    },
    []
  );

  const handleToggleDone = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              done: !task.done,
              completedAt: !task.done ? new Date().toISOString() : undefined,
            }
          : task
      )
    );
  }, []);

  const handleDeleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const handleResetSamples = useCallback(() => {
    setTasks(createSampleTasks(getTodayDateString()));
  }, []);

  const handleOpenBangla = useCallback(() => {
    if (pathname !== '/app') {
      navigate('/app?view=bangla');
      return;
    }
    setBanglaOpen(true);
  }, [pathname, navigate]);

  const handleHeaderAddClick = useCallback(() => {
    if (pathname !== '/app') {
      navigate('/app?focus=add');
      return;
    }
    const el = document.getElementById('add-task-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    courseInputRef.current?.focus();
  }, [pathname, navigate]);

  const handleCloseBangla = useCallback(() => {
    setBanglaOpen(false);
    const url = new URL(window.location.href);
    if (url.searchParams.get('view') === 'bangla') {
      url.searchParams.delete('view');
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header
        currentPath={pathname}
        onNavigate={navigate}
        onAddTaskClick={handleHeaderAddClick}
      />

      {pathname === '/features' ? (
        <FeaturesPage
          onNavigate={navigate}
          onResetSamples={handleResetSamples}
          activeCount={activeCount}
          doneCount={doneCount}
          totalCount={evaluatedTasks.length}
        />
      ) : (
        <PlannerPage
          evaluatedTasks={evaluatedTasks}
          topTask={topTask}
          courseInputRef={courseInputRef}
          onAddTask={handleAddTask}
          onToggleDone={handleToggleDone}
          onDeleteTask={handleDeleteTask}
          onResetSamples={handleResetSamples}
          onOpenBangla={handleOpenBangla}
          onNavigateFeatures={() => navigate('/features')}
        />
      )}

      <footer className="hidden border-t border-line bg-surface md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 text-xs text-muted lg:px-8">
          <span>StudyPlan BD · Built for university students in Dhaka</span>
          <div className="flex items-center gap-5">
            <a
              href="/app"
              onClick={(e) => {
                e.preventDefault();
                navigate('/app');
              }}
              className="hover:text-ink transition-colors"
            >
              Planner
            </a>
            <a
              href="/features"
              onClick={(e) => {
                e.preventDefault();
                navigate('/features');
              }}
              className="hover:text-ink transition-colors"
            >
              Features
            </a>
          </div>
        </div>
      </footer>

      <MobileBottomNav
        currentPath={pathname}
        onNavigate={navigate}
        onOpenBangla={handleOpenBangla}
      />

      <BanglaTopTaskModal
        open={banglaOpen}
        topTask={topTask}
        onClose={handleCloseBangla}
        onMarkDone={handleToggleDone}
      />
    </div>
  );
}

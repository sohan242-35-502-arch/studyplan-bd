interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onAddTaskClick: () => void;
}

export function Header({ currentPath, onNavigate, onAddTaskClick }: HeaderProps) {
  const isPlanner = currentPath === '/app' || currentPath === '/';
  const isFeatures = currentPath === '/features';

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="/app"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/app');
          }}
          className="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          StudyPlan BD
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          <a
            href="/app"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/app');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              isPlanner
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:text-ink'
            } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
          >
            Planner
          </a>
          <a
            href="/features"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/features');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              isFeatures
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:text-ink'
            } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
          >
            Features
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onAddTaskClick}
            className="min-h-[40px] rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Add task
          </button>
        </div>
      </div>
    </header>
  );
}

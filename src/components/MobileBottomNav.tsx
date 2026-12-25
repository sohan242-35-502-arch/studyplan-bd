import { ClipboardList, Languages, LayoutList } from 'lucide-react';

interface MobileBottomNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenBangla: () => void;
}

export function MobileBottomNav({
  currentPath,
  onNavigate,
  onOpenBangla,
}: MobileBottomNavProps) {
  const isPlanner = currentPath === '/app' || currentPath === '/';
  const isFeatures = currentPath === '/features';

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-30 h-14 border-t border-line bg-surface/95 backdrop-blur-sm md:hidden"
    >
      <div className="grid h-full grid-cols-3">
        <a
          href="/app"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/app');
          }}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
            isPlanner ? 'text-accent' : 'text-muted hover:text-ink'
          }`}
        >
          <LayoutList className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">Planner</span>
        </a>

        <button
          type="button"
          onClick={onOpenBangla}
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted transition-colors hover:text-accent cursor-pointer font-bangla"
        >
          <Languages className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">বাংলা</span>
        </button>

        <a
          href="/features"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/features');
          }}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
            isFeatures ? 'text-accent' : 'text-muted hover:text-ink'
          }`}
        >
          <ClipboardList className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">Features</span>
        </a>
      </div>
    </nav>
  );
}

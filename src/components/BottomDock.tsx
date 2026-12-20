import { Compass, Flame, Megaphone } from 'lucide-react';
import { usePairly, type RoutePath } from '../context/PairlyContext';

export function BottomDock() {
  const { route, navigate, sparks } = usePairly();

  const items: { label: string; to: RoutePath; icon: typeof Compass; badge?: number }[] = [
    { label: 'Lobby', to: '/lobby', icon: Compass },
    { label: 'Sparks', to: '/sparks', icon: Flame, badge: sparks.length || undefined },
    { label: 'Shoutouts', to: '/shoutouts', icon: Megaphone },
  ];

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
      <div className="pairly-nav-pill rounded-full p-1.5 flex items-center gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            route === item.to ||
            (item.to === '/lobby' && (route === '/interests' || route === '/chat'));
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-[#635BFF] text-white shadow-[0_6px_18px_-4px_rgba(99,91,255,0.75)]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
              {item.badge ? (
                <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white/20 px-1 font-mono text-[10px] text-white">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

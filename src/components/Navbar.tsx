import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Sparkles,
  Music2,
  Lock,
  Timer,
  Menu,
  X,
  CheckCircle2,
} from 'lucide-react';
import { usePairly, type RoutePath } from '../context/PairlyContext';

export function PairlyLogo({ dark = true }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        width="22"
        height="16"
        viewBox="0 0 28 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="10"
          cy="10"
          r="6.5"
          stroke={dark ? '#8B85FF' : '#635BFF'}
          strokeWidth="2.3"
        />
        <circle
          cx="18"
          cy="10"
          r="6.5"
          stroke={dark ? '#FFFFFF' : '#09090B'}
          strokeWidth="2.3"
        />
      </svg>
      <span
        className={`font-display text-[17px] font-bold tracking-tight ${
          dark ? 'text-white' : 'text-[#09090B]'
        }`}
      >
        orbit<span className="text-[#7C72FF]">.</span>
      </span>
    </span>
  );
}

const FEATURE_ITEMS = [
  {
    icon: Sparkles,
    title: 'Interest Match',
    desc: 'Weighted % Vibe Match across 108 curated IARE tags.',
    route: '/interests' as RoutePath,
  },
  {
    icon: Music2,
    title: 'Vibe Check & Song Swap',
    desc: 'Rapid 1-tap cards, blind ranking, and 30s previews.',
    route: '/lobby' as RoutePath,
  },
  {
    icon: Lock,
    title: 'Keep Spark & Reveal',
    desc: '7-day anonymous threads and double-opt-in handle swap.',
    route: '/sparks' as RoutePath,
  },
  {
    icon: Timer,
    title: 'Pomodoro Sync',
    desc: '25/5 focus timer with shared rain and lo-fi ambient sound.',
    route: '/lobby' as RoutePath,
  },
];

export function Navbar() {
  const { route, navigate, user } = usePairly();
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setFeaturesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navLinks: { label: string; to: RoutePath }[] = [
    { label: 'Lobby', to: '/lobby' },
    { label: 'Sparks', to: '/sparks' },
    { label: 'Shoutouts', to: '/shoutouts' },
    { label: 'Safety', to: '/safety' },
    { label: 'Admin', to: '/admin' },
  ];

  const handleNav = (to: RoutePath) => {
    setFeaturesOpen(false);
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div
        ref={dropRef}
        className="mx-auto max-w-[960px] pointer-events-auto relative"
      >
        <nav className="pairly-nav-pill rounded-full px-4 py-2 sm:px-5 sm:py-2.5 flex items-center justify-between gap-3">
          {/* Left Brand */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2 cursor-pointer focus:outline-none"
          >
            <PairlyLogo dark />
            <span className="hidden sm:inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-zinc-300 border border-white/10">
              IARE
            </span>
          </button>

          {/* Center Nav */}
          <div className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={() => setFeaturesOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                featuresOpen
                  ? 'bg-white/14 text-white'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Features
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  featuresOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {navLinks.map((item) => {
              const active =
                route === item.to ||
                (item.to === '/lobby' && (route === '/interests' || route === '/chat'));
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleNav(item.to)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-white/15 text-white'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-2">
            {user.verified ? (
              <button
                type="button"
                onClick={() => handleNav('/lobby')}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/12 hover:bg-white/18 border border-white/10 px-3.5 py-1.5 text-[12.5px] font-medium text-white transition cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="max-w-[120px] truncate">{user.alias}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('/verify')}
                className="pairly-btn-primary rounded-full px-4 py-1.5 text-[13px] font-semibold text-white cursor-pointer"
              >
                Start Chatting
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-zinc-300 hover:text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Rich Features Dropdown */}
        {featuresOpen && (
          <div className="hidden md:grid grid-cols-2 gap-2 mt-2.5 rounded-2xl bg-[#0D0D12] border border-white/10 p-3 shadow-2xl">
            {FEATURE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className="flex items-start gap-3 rounded-xl p-3 text-left hover:bg-white/8 transition-colors cursor-pointer group"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#635BFF]/20 text-[#9B95FF] group-hover:bg-[#635BFF]/30">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-[13.5px] font-semibold text-white">
                      {item.title}
                    </span>
                    <span className="block text-[12px] leading-snug text-zinc-400 mt-0.5">
                      {item.desc}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-2 rounded-2xl bg-[#0D0D12] border border-white/10 p-3 shadow-2xl space-y-1">
            {navLinks.map((item) => (
              <button
                key={item.to}
                type="button"
                onClick={() => handleNav(item.to)}
                className={`w-full text-left rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  route === item.to
                    ? 'bg-[#635BFF] text-white'
                    : 'text-zinc-300 hover:bg-white/8 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('/interests')}
              className="w-full text-left rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/8 hover:text-white"
            >
              Interest Graph (108 Tags)
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

import { useEffect, useState } from 'react';
import {
  Lock,
  Sparkles,
  Flame,
  Megaphone,
  SlidersHorizontal,
  ShieldAlert,
  BookOpen,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { usePairly } from '../context/PairlyContext';
import { SIMULATED_PEERS, type SparkThread } from '../data/iareData';
import { BottomDock } from '../components/BottomDock';

const MOODS = [
  'Chill & Late-Night',
  'Deep 2AM Talks',
  'Exam Cram / Pomodoro',
  'Music & Song Swap',
  'Banter & Hot Takes',
];

export function LobbyPage() {
  const {
    user,
    navigate,
    pollOptions,
    votedPollId,
    votePoll,
    toggleSosStudyMode,
    setSessionMood,
    setActiveChatSparkId,
    saveToSparks,
  } = usePairly();

  const [countdown, setCountdown] = useState('04:12:38');
  const [matchingStage, setMatchingStage] = useState<
    'idle' | 'strict' | 'matched'
  >('idle');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const target = new Date(now);
      target.setHours(21, 0, 0, 0);
      if (now >= target) target.setDate(target.getDate() + 1);
      const diff = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
      const h = String(Math.floor(diff / 3600)).padStart(2, '0');
      const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
      const s = String(diff % 60).padStart(2, '0');
      setCountdown(`${h}:${m}:${s}`);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const totalVotes = pollOptions.reduce((sum, o) => sum + o.votes, 0);

  const handleEnterQueue = () => {
    setMatchingStage('strict');
    window.setTimeout(() => {
      const peer =
        SIMULATED_PEERS[Math.floor(Math.random() * SIMULATED_PEERS.length)];
      const shared = peer.tags.filter(
        (t) => user.selectedTags.includes(t) || user.boostedTags.includes(t)
      );
      const displayTags =
        shared.length >= 2 ? shared.slice(0, 3) : peer.tags.slice(0, 3);
      const score = Math.min(98, 84 + displayTags.length * 4);

      const newThread: SparkThread = {
        id: 'live-' + Date.now(),
        peerAlias: peer.alias,
        matchScore: score,
        sharedTags: displayTags,
        daysRemaining: 7,
        streakNights: 1,
        messageCount: 1,
        mutualRevealMe: false,
        mutualRevealPeer: false,
        peerHandle: peer.handle,
        karmaGiven: false,
        muted: false,
        messages: [
          {
            id: 'sys-1',
            sender: 'system',
            text: `Matched with ${peer.alias} (${score}% Vibe Match · Department Hidden). Pre-send filter & PII guard active.`,
            timestamp: 'now',
          },
          {
            id: 'peer-0',
            sender: 'peer',
            text: peer.replies[0],
            timestamp: 'just now',
          },
        ],
      };

      saveToSparks(newThread);
      setActiveChatSparkId(newThread.id);
      setMatchingStage('matched');
      navigate('/chat');
    }, 1800);
  };

  return (
    <div className="mx-auto max-w-[960px] px-4 py-10 pb-28">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[12.5px] font-medium text-zinc-500">
            Playlist &amp; Lo-Fi Night · Next Drop Window 21:00–00:30
          </div>
          <h1 className="mt-1 font-display text-[30px] sm:text-[34px] font-extrabold tracking-tight text-[#09090B]">
            IARE matching lobby
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#09090B] px-3.5 py-1.5 text-[12px] font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            14 online
          </span>
          <span className="font-mono text-[12px] text-zinc-500">
            3 chatting · {countdown}
          </span>
        </div>
      </div>

      {/* Main Queue Gate or Active Queue Card */}
      <div className="mt-7 rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.06)]">
        {!user.verified ? (
          <div className="text-center max-w-[540px] mx-auto">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF0FF] text-[#635BFF]">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="mt-4 font-display text-[24px] font-extrabold text-[#09090B]">
              Verify to enter the queue
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-zinc-500">
              Verify once with your IARE or verified Google account to unlock
              real-time, mutual-preference campus matching.
            </p>
            <button
              type="button"
              onClick={() => navigate('/verify')}
              className="pairly-btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-white cursor-pointer"
            >
              Verify Campus Status
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#4F46E5] bg-[#EEF0FF] rounded-full px-3 py-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {user.alias} · {user.matchPreference}
                </div>
                <h2 className="mt-2.5 font-display text-[22px] font-extrabold text-[#09090B]">
                  Ready for Drop Hours matching
                </h2>
              </div>

              <button
                type="button"
                onClick={toggleSosStudyMode}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-semibold transition cursor-pointer ${
                  user.sosStudyMode
                    ? 'border-[#635BFF] bg-[#EEF0FF] text-[#4F46E5]'
                    : 'border-zinc-200 bg-[#F8F9FB] text-zinc-600 hover:bg-zinc-100'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                SOS Study Mode (1.5×): {user.sosStudyMode ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Session Mood */}
            <div className="mt-5">
              <div className="text-[12px] font-semibold text-zinc-500 mb-2">
                Session mood
              </div>
              <div className="flex flex-wrap gap-2">
                {MOODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSessionMood(m)}
                    className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                      user.sessionMood === m
                        ? 'bg-[#09090B] text-white'
                        : 'bg-[#F8F9FB] border border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={matchingStage === 'strict'}
                onClick={handleEnterQueue}
                className="pairly-btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3 text-[14px] font-semibold text-white cursor-pointer"
              >
                {matchingStage === 'strict' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Scanning Strict Queue (0–15s · 2.0× boosts)...
                  </>
                ) : (
                  <>
                    Enter Live Matching Queue
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/interests')}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-5 py-3 text-[13.5px] font-semibold text-[#09090B] cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Edit Interest Graph ({user.selectedTags.length})
              </button>
            </div>
          </div>
        )}

        {/* 3 Summary Mini-Cards */}
        <div className="mt-8 pt-6 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {[
            {
              code: '01 · WEIGHTED',
              title: '108 campus tags',
              desc: '2.0× dual-boost vibe scoring.',
            },
            {
              code: '02 · LIVE',
              title: 'Zero dead air',
              desc: 'Vibe Check, Song Swap & Pomodoro.',
            },
            {
              code: '03 · PRIVATE',
              title: 'No pics or names',
              desc: 'Mutual reveal only after 3m & 15 msgs.',
            },
          ].map((item) => (
            <div
              key={item.code}
              className="rounded-2xl border border-zinc-200/80 bg-[#F8F9FB] p-4"
            >
              <div className="font-mono text-[10.5px] font-semibold text-[#635BFF]">
                {item.code}
              </div>
              <div className="mt-1 font-display text-[15px] font-bold text-[#09090B]">
                {item.title}
              </div>
              <div className="mt-0.5 text-[12.5px] text-zinc-500">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 2-Column Section: Poll + Quick Links */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Question of the Night Poll */}
        <div className="md:col-span-7 rounded-3xl border border-zinc-200/90 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#635BFF]">
                Question of the Night
              </div>
              <h3 className="mt-0.5 font-display text-[19px] font-bold text-[#09090B]">
                Today&apos;s IARE Mood
              </h3>
            </div>
            <span className="font-mono text-[11.5px] text-zinc-400">
              {totalVotes} campus votes
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {pollOptions.map((opt) => {
              const pct =
                totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
              const isVoted = votedPollId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => votePoll(opt.id)}
                  className={`relative w-full overflow-hidden rounded-xl border p-3 text-left transition cursor-pointer ${
                    isVoted
                      ? 'border-[#635BFF] bg-[#EEF0FF]/40'
                      : 'border-zinc-200/80 bg-[#F8F9FB] hover:border-zinc-300'
                  }`}
                >
                  <div
                    className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                      isVoted ? 'bg-[#635BFF]/18' : 'bg-zinc-200/55'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                  <div className="relative flex items-center justify-between text-[13.5px]">
                    <span className="font-semibold text-[#09090B]">
                      {opt.label}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-zinc-600">
                      {pct}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-5 rounded-3xl border border-zinc-200/90 bg-[#F8F9FB] p-6 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="font-display text-[15px] font-bold text-[#09090B] mb-3">
              Quick Campus Jump
            </div>
            {[
              {
                icon: Flame,
                label: '7-Day Active Sparks',
                sub: 'Saved threads & mutual reveals',
                to: '/sparks' as const,
              },
              {
                icon: Megaphone,
                label: 'Shoutout Wall & Vibe Card',
                sub: 'Anonymous notes + 9:16 PNG export',
                to: '/shoutouts' as const,
              },
              {
                icon: SlidersHorizontal,
                label: 'Edit Interest Graph',
                sub: '108 tags across 6 categories',
                to: '/interests' as const,
              },
            ].map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => navigate(link.to)}
                  className="w-full rounded-2xl border border-zinc-200/80 bg-white hover:border-[#635BFF]/50 p-3.5 flex items-center gap-3 text-left transition cursor-pointer"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#635BFF]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-[13.5px] font-bold text-[#09090B]">
                      {link.label}
                    </span>
                    <span className="block text-[12px] text-zinc-500">
                      {link.sub}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-zinc-200/80 flex items-center gap-2 text-[12px] text-zinc-500">
            <ShieldAlert className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>3-strike ban enforcement active · AES-256-GCM vault</span>
          </div>
        </div>
      </div>

      <BottomDock />
    </div>
  );
}

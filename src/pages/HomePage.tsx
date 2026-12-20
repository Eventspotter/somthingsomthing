import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  Heart,
  Music2,
  Lock,
  Timer,
  ShieldCheck,
  Zap,
  Check,
  Minus,
  ChevronDown,
  Headphones,
  Play,
  Pause,
  RotateCcw,
} from 'lucide-react';
import { usePairly } from '../context/PairlyContext';
import { PairlyLogo } from '../components/Navbar';

type PreviewTab = 'interest' | 'vibe' | 'song' | 'spark' | 'pomodoro';

const FAQ_ITEMS = [
  {
    q: 'Can anyone see my name, roll number, or department?',
    a: 'Never by default. Roll numbers and emails are HMAC-SHA256 hashed on the server strictly to block duplicate accounts and enforce campus bans. Same-department matches at IARE are hidden by default, and handles only swap if both students explicitly accept Mutual Reveal after 3 minutes and 15 messages.',
  },
  {
    q: 'Does orbit. store my email or Google password?',
    a: 'Never. Sign-in runs through Google SSO or IARE student verification without storing raw passwords. Emails are normalized, +tag aliases are stripped, and only an HMAC-SHA256 hash is retained to prevent duplicate accounts and enforce 3-strike bans.',
  },
  {
    q: 'How does the % Vibe Match score actually work?',
    a: 'Shared interests across Music, Movies, Dramas & Series, Study & Academics, Hobbies & Gaming, and Campus & Vibes are weighted: both boosted = 2.0×, one boosted = 1.5×, standard overlap = 1.0×, combined with session mood compatibility and SOS Study Mode (1.5× academic boost during exam weeks).',
  },
  {
    q: 'Is orbit. affiliated with IARE administration?',
    a: 'No. orbit. for IARE is an independent student-built community platform. It is not affiliated with or endorsed by the Institute of Aeronautical Engineering administration. Built for verified 18+ students, with 1-click account deletion available anytime on Safety.',
  },
];

export function HomePage() {
  const { navigate, user } = usePairly();
  const [activeTab, setActiveTab] = useState<PreviewTab>('interest');

  // Vibe Check interactive state
  const [vibeChoice, setVibeChoice] = useState<'chai' | 'coffee' | null>(null);

  // Song Swap interactive audio preview
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const playTimeoutRef = useRef<number | null>(null);

  // Pomodoro interactive state
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);

  // Queue Density interactive widget
  const [densityMode, setDensityMode] = useState<'night' | 'monthly'>('night');
  const [queueCount, setQueueCount] = useState(60);

  // FAQ accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (!pomoRunning) return;
    const id = window.setInterval(() => {
      setPomoSeconds((s) => (s > 0 ? s - 1 : 25 * 60));
    }, 1000);
    return () => window.clearInterval(id);
  }, [pomoRunning]);

  useEffect(() => {
    return () => {
      if (playTimeoutRef.current) window.clearTimeout(playTimeoutRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  const toggleSongPreview = () => {
    if (isPlayingPreview) {
      setIsPlayingPreview(false);
      if (playTimeoutRef.current) window.clearTimeout(playTimeoutRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      return;
    }

    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;
      const notes = [261.63, 329.63, 392.0, 493.88];
      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.12 + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 4.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + 4.3);
      });
      setIsPlayingPreview(true);
      playTimeoutRef.current = window.setTimeout(() => {
        setIsPlayingPreview(false);
        ctx.close().catch(() => {});
        audioCtxRef.current = null;
      }, 4300);
    } catch {
      setIsPlayingPreview((v) => !v);
    }
  };

  const estWaitSeconds = Math.max(8, Math.round(52 - queueCount * 0.46));
  const pairingsTonight = Math.round(queueCount * 2.4);
  const monthlyPairings = pairingsTonight * 18;
  const relaxationStage =
    queueCount >= 70 ? 'Strict' : queueCount >= 35 ? 'Medium' : 'Broad';

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const tabs: { id: PreviewTab; label: string; icon: typeof Sparkles }[] = [
    { id: 'interest', label: 'Interest Match', icon: Sparkles },
    { id: 'vibe', label: 'Vibe Check', icon: Heart },
    { id: 'song', label: 'Song Swap', icon: Music2 },
    { id: 'spark', label: 'Keep Spark', icon: Lock },
    { id: 'pomodoro', label: 'Pomodoro', icon: Timer },
  ];

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="mx-auto max-w-[960px] px-4 pt-12 pb-16 sm:pt-16 sm:pb-24 text-center">
        <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-zinc-500">
          <span>Verified IARE Campus Community</span>
          <span className="text-zinc-300">·</span>
          <span>Drop Hours 21:00–00:30</span>
        </div>

        <h1 className="mt-4 font-display text-[38px] sm:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#09090B]">
          Meet someone who gets it.
          <br />
          Before you know their name.
        </h1>

        <p className="mx-auto mt-5 max-w-[540px] text-[15.5px] sm:text-[16.5px] leading-relaxed text-zinc-500">
          Anonymous, interest-matched IARE campus chats. Pair on music, movies,
          dramas, and study vibes — no pics, no bios, just good convos.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate(user.verified ? '/lobby' : '/verify')}
            className="pairly-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-white cursor-pointer"
          >
            {user.verified ? 'Enter Live Queue' : 'Start Chatting'}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/lobby')}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-6 py-3 text-[14px] font-semibold text-[#09090B] transition cursor-pointer"
          >
            View Live Lobby
          </button>
        </div>

        <div className="mt-5 font-mono text-[12px] text-zinc-500 flex items-center justify-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            14 online now
          </span>
          <span className="text-zinc-300">·</span>
          <span>3 active</span>
          <span className="text-zinc-300">·</span>
          <span>Verified IARE Google</span>
        </div>

        {/* 5-TAB SEGMENTED CONTROL */}
        <div className="mt-9 inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-zinc-200/90 bg-[#F8F9FB] p-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#09090B] shadow-sm border border-zinc-200/80 font-semibold'
                    : 'text-zinc-500 hover:text-zinc-800 border border-transparent'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isActive ? 'text-[#635BFF]' : 'text-zinc-400'
                  }`}
                />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* VIBRANT GRADIENT PREVIEW FRAME */}
        <div className="mt-6 rounded-[28px] pairly-gradient-frame p-5 sm:p-8 shadow-[0_28px_60px_-24px_rgba(99,91,255,0.48)] text-left">
          <div className="rounded-[20px] bg-white p-6 sm:p-8 shadow-sm min-h-[250px] flex items-center">
            {activeTab === 'interest' && (
              <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7">
                  <div className="text-[12px] font-medium text-zinc-400">
                    Verified IARE Student · Department Hidden
                  </div>
                  <h3 className="mt-1.5 font-display text-[24px] sm:text-[26px] font-bold tracking-tight text-[#09090B]">
                    Velvet Synthwave #42
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-500 max-w-[440px]">
                    Matched on your boosted tags. Zero photos, zero roll-number
                    leakage, and three tailored icebreakers waiting inside.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {['K-Dramas', 'Lo-Fi & Chill', 'Coding & DSA'].map((tag, i) => (
                      <span
                        key={tag}
                        className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold ${
                          i < 2
                            ? 'bg-[#EEF0FF] text-[#4F46E5]'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-5">
                  <div className="rounded-2xl border border-zinc-100 bg-[#F8F9FB] p-6 flex flex-col items-center justify-center">
                    <div className="relative h-28 w-28 flex items-center justify-center">
                      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="#E5E7EB"
                          strokeWidth="8"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="#22C55E"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray="263.89"
                          strokeDashoffset="21.1"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-display text-[24px] font-extrabold text-[#09090B] leading-none">
                          92%
                        </span>
                        <span className="text-[11px] text-zinc-500 mt-1">
                          vibe match
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 text-[12.5px] font-medium text-zinc-500">
                      3 boosted overlaps
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'vibe' && (
              <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7">
                  <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    60-Second Vibe Check
                  </div>
                  <h3 className="mt-2 font-display text-[24px] sm:text-[26px] font-bold tracking-tight text-[#09090B]">
                    2 AM fuel of choice?
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-500 max-w-[440px]">
                    Tap your answer to see live reveal behavior when both IARE
                    students respond simultaneously — zero awkward small talk.
                  </p>
                </div>
                <div className="md:col-span-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => setVibeChoice('chai')}
                    className={`w-full rounded-2xl border p-4 text-left transition cursor-pointer flex items-center justify-between ${
                      vibeChoice === 'chai'
                        ? 'border-[#635BFF] bg-[#EEF0FF] text-[#4F46E5]'
                        : 'border-zinc-200 bg-[#F8F9FB] hover:border-zinc-300 text-[#09090B]'
                    }`}
                  >
                    <span className="font-semibold text-[14px]">
                      Hot Canteen Chai
                    </span>
                    {vibeChoice === 'chai' && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        Matched! Peer picked Chai
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVibeChoice('coffee')}
                    className={`w-full rounded-2xl border p-4 text-left transition cursor-pointer flex items-center justify-between ${
                      vibeChoice === 'coffee'
                        ? 'border-[#635BFF] bg-[#EEF0FF] text-[#4F46E5]'
                        : 'border-zinc-200 bg-[#F8F9FB] hover:border-zinc-300 text-[#09090B]'
                    }`}
                  >
                    <span className="font-semibold text-[14px]">
                      Iced Cold Coffee
                    </span>
                    {vibeChoice === 'coffee' && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                        Split! Peer picked Chai
                      </span>
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'song' && (
              <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7">
                  <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    30s Synced Song Swap
                  </div>
                  <h3 className="mt-2 font-display text-[24px] sm:text-[26px] font-bold tracking-tight text-[#09090B]">
                    Midnight Campus Rain
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-500 max-w-[440px]">
                    Search live tracks and drop synced 30-second audio previews
                    right inside chat — zero raw file drops.
                  </p>
                  <div className="mt-5 flex items-end gap-1.5 h-10">
                    {[35, 65, 90, 50, 80, 100, 60, 85, 45, 70, 55, 40].map(
                      (h, idx) => (
                        <span
                          key={idx}
                          style={{
                            height: `${h}%`,
                            animationDelay: `${idx * 90}ms`,
                          }}
                          className={`w-1.5 rounded-full transition-colors ${
                            isPlayingPreview
                              ? 'bg-[#635BFF] animate-wave-bar'
                              : 'bg-indigo-200'
                          }`}
                        />
                      )
                    )}
                  </div>
                </div>
                <div className="md:col-span-5">
                  <div className="rounded-2xl border border-zinc-100 bg-[#F8F9FB] p-6 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white border border-zinc-200 text-[#635BFF]">
                      <Headphones className="w-5 h-5" />
                    </div>
                    <p className="mt-3 text-[13px] text-zinc-500">
                      Tap to preview in sync inside any active room.
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={toggleSongPreview}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B] hover:bg-zinc-800 px-4 py-2 text-[12.5px] font-semibold text-white transition cursor-pointer"
                      >
                        {isPlayingPreview ? (
                          <>
                            <Pause className="w-3.5 h-3.5" /> Stop Preview
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" /> Play 30s Sync
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('/lobby')}
                        className="rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#09090B] hover:bg-zinc-50 cursor-pointer"
                      >
                        Try in chat
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'spark' && (
              <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7">
                  <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    Stage 2 &amp; 3 Continuity
                  </div>
                  <h3 className="mt-2 font-display text-[24px] sm:text-[26px] font-bold tracking-tight text-[#09090B]">
                    Keep Spark &amp; Double-Opt-In Reveal
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-500 max-w-[440px]">
                    2 Spark tokens per day. Save a great conversation to a 7-day
                    anonymous inbox when both tap Keep Spark, with live two-way
                    messaging and auto-renewal.
                  </p>
                </div>
                <div className="md:col-span-5 space-y-3">
                  <div className="rounded-2xl border border-zinc-100 bg-[#F8F9FB] p-4">
                    <div className="font-semibold text-[14px] text-[#09090B]">
                      7-Day Active Sparks
                    </div>
                    <p className="text-[12.5px] text-zinc-500 mt-1">
                      Message back anytime with multi-night streaks.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-zinc-100 bg-[#F8F9FB] p-4">
                    <div className="font-semibold text-[14px] text-[#09090B]">
                      Mutual Reveal
                    </div>
                    <p className="text-[12.5px] text-zinc-500 mt-1">
                      Handles unlock only when both accept after 3m &amp; 15 msgs.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pomodoro' && (
              <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7">
                  <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    Synced Study Buddy Mode
                  </div>
                  <h3 className="mt-2 font-display text-[24px] sm:text-[26px] font-bold tracking-tight text-[#09090B]">
                    25 / 5 Pomodoro + Ambient Sound
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-500 max-w-[440px]">
                    Turn on SOS Study Mode during IARE mid-sem &amp; placement
                    weeks to boost Study &amp; Academics matches by 1.5× and sync
                    rain or lo-fi brown noise together.
                  </p>
                </div>
                <div className="md:col-span-5">
                  <div className="rounded-2xl border border-zinc-100 bg-[#F8F9FB] p-6 text-center">
                    <div className="font-mono text-[44px] font-bold tracking-tight text-[#09090B] leading-none">
                      {formatTimer(pomoSeconds)}
                    </div>
                    <div className="mt-2 text-[12.5px] font-medium text-zinc-500">
                      Focus block synced
                    </div>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPomoRunning((r) => !r)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B] hover:bg-zinc-800 px-4 py-1.5 text-[12px] font-semibold text-white cursor-pointer"
                      >
                        {pomoRunning ? (
                          <>
                            <Pause className="w-3.5 h-3.5" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" /> Start Block
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPomoRunning(false);
                          setPomoSeconds(25 * 60);
                        }}
                        className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white p-1.5 text-zinc-600 hover:bg-zinc-50 cursor-pointer"
                        aria-label="Reset timer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3 FEATURE CARDS */}
      <section className="mx-auto max-w-[960px] px-4 py-12 border-t border-zinc-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: 'Verified IARE peers only',
              desc: 'Every member verifies once with a verified Google / IARE account. Identifiers are HMAC-hashed to stop duplicates and keep rooms safe.',
            },
            {
              icon: Zap,
              title: 'Zero dead air',
              desc: 'Start with three tailored icebreakers from your shared interests, then jump straight into 60s Vibe Check cards, Blind Ranking, or a 30s Song Swap.',
            },
            {
              icon: Lock,
              title: 'Built for campus safety',
              desc: 'Pre-send toxicity filtering, early PII leak nudges, 1-tap encrypted reports covering the last 30 messages, and a strict 3-strike ban system.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-zinc-200/80 bg-[#F8F9FB]/70 p-6"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#635BFF]">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <h3 className="mt-4 font-display text-[16px] font-bold text-[#09090B]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-500">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-[960px] px-4 py-16">
        <div className="text-center max-w-[520px] mx-auto">
          <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#635BFF]">
            How it works
          </div>
          <h2 className="mt-2 font-display text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#09090B]">
            Three quiet steps from verified to vibing.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              num: '01',
              title: 'Verify once, stay anonymous',
              desc: 'Sign in with your verified IARE or Google account. Your roll number is hashed and your department stays hidden.',
              pills: ['Instant verification', 'No public profiles or pics'],
            },
            {
              num: '02',
              title: 'Pick your 6-category vibe',
              desc: 'Select 5–15 curated tags across Music, Movies, Dramas, Study, Hobbies, and Campus, then star your Top 3.',
              pills: ['2.0× dual-boost scoring', 'Session mood picker'],
            },
            {
              num: '03',
              title: 'Match, play, or Keep Spark',
              desc: 'Pair during Drop Hours with tailored icebreakers, synced 30s Song Swaps, Pomodoro focus, and 7-day Spark continuity.',
              pills: ['Mutual reveal at 3m & 15 msgs', 'Zero-leakage defaults'],
            },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-zinc-200/80 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[12px] font-semibold text-[#635BFF]">
                  {step.num}
                </span>
                <h3 className="mt-2 font-display text-[17px] font-bold text-[#09090B]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-500">
                  {step.desc}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {step.pills.map((p) => (
                  <span
                    key={p}
                    className="rounded-full bg-[#F8F9FB] border border-zinc-200/80 px-2.5 py-1 text-[11px] font-medium text-zinc-600"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="mx-auto max-w-[960px] px-4 py-14">
        <div className="text-center max-w-[540px] mx-auto">
          <h2 className="font-display text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#09090B]">
            Why campuses outgrow random chat sites.
          </h2>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-zinc-200/90 bg-white">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-zinc-200/80 bg-[#F8F9FB]">
                <th className="py-3.5 px-5 text-[12.5px] font-semibold text-zinc-500">
                  Safeguard &amp; UX
                </th>
                <th className="py-3.5 px-5 text-[13.5px] font-display font-bold text-[#09090B]">
                  orbit<span className="text-[#635BFF]">.</span> (IARE)
                </th>
                <th className="py-3.5 px-5 text-[12.5px] font-semibold text-zinc-400">
                  Random roulette apps
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-[13.5px]">
              {[
                ['Campus-only identity verification', 'Verified IARE / Google SSO', 'Anonymous bots'],
                ['Mutual gender-preference queue routing', 'Verified + 30-day lock', 'Unverified self-report'],
                ['Weighted interest matching', '108 tags + Top-3 boosts', 'Random roulette'],
                ['Pre-send toxicity & PII leak guard', 'Real-time filter + nudge', 'No guardrails'],
                ['Zero-leakage mutual handle reveal', 'Locked 3m & 15 msgs', 'Instant spam'],
              ].map(([feature, pairlyVal, otherVal]) => (
                <tr key={feature} className="hover:bg-[#F8F9FB]/50">
                  <td className="py-3.5 px-5 font-medium text-[#09090B]">
                    {feature}
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-[#09090B]">
                    <span className="inline-flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <Check className="w-3 h-3" />
                      </span>
                      {pairlyVal}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-zinc-400">
                    <span className="inline-flex items-center gap-2">
                      <Minus className="w-3.5 h-3.5 text-zinc-300" />
                      {otherVal}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* INTERACTIVE QUEUE DENSITY WIDGET */}
      <section className="mx-auto max-w-[960px] px-4 py-14">
        <div className="rounded-3xl border border-zinc-200/90 bg-[#F8F9FB] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#635BFF]">
                Live Queue Simulator
              </div>
              <h2 className="mt-1 font-display text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#09090B]">
                Queue density during IARE Drop Hours.
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-zinc-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setDensityMode('night')}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                  densityMode === 'night'
                    ? 'bg-[#09090B] text-white'
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                Drop Night
              </button>
              <button
                type="button"
                onClick={() => setDensityMode('monthly')}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                  densityMode === 'monthly'
                    ? 'bg-[#09090B] text-white'
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-200/80 bg-white p-4">
                  <div className="text-[12px] font-medium text-zinc-500">
                    Estimated wait
                  </div>
                  <div className="mt-1 font-mono text-[30px] font-bold text-[#635BFF]">
                    {estWaitSeconds}s
                  </div>
                </div>
                <div className="rounded-2xl border border-zinc-200/80 bg-white p-4">
                  <div className="text-[12px] font-medium text-zinc-500">
                    {densityMode === 'night'
                      ? 'Pairings tonight'
                      : 'Monthly pairings'}
                  </div>
                  <div className="mt-1 font-mono text-[30px] font-bold text-[#09090B]">
                    {densityMode === 'night' ? pairingsTonight : monthlyPairings}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200/80 bg-white p-4">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-zinc-600">
                    Active students in queue
                  </span>
                  <span className="font-mono font-bold text-[#09090B]">
                    {queueCount}
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={100}
                  value={queueCount}
                  onChange={(e) => setQueueCount(Number(e.target.value))}
                  className="pairly-slider w-full mt-3"
                />
                <div className="mt-4 space-y-1.5 text-[12.5px] text-zinc-500">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                    Atomic server pairing prevents double-matching.
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                    Filter relaxes honestly at 15s / 30s / 45s+ without silent
                    zero-overlap matches.
                  </div>
                </div>
              </div>
            </div>

            {/* Dot-Grid Node Visualizer */}
            <div className="md:col-span-5 rounded-2xl border border-zinc-200/80 bg-white p-5">
              <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                <span>
                  Relaxation:{' '}
                  <strong className="text-[#09090B]">{relaxationStage}</strong>
                </span>
                <span>Window: 21:00–00:30</span>
              </div>
              <div className="mt-4 grid grid-cols-10 gap-2 py-2">
                {Array.from({ length: 60 }).map((_, idx) => {
                  const active = idx < Math.round((queueCount / 100) * 60);
                  const paired = active && idx % 3 === 0;
                  return (
                    <span
                      key={idx}
                      className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                        paired
                          ? 'bg-emerald-500 scale-110'
                          : active
                          ? 'bg-[#635BFF]/75'
                          : 'bg-zinc-200'
                      }`}
                    />
                  );
                })}
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> Paired
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#635BFF]/75" /> Matching
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-zinc-200" /> Open slot
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="mx-auto max-w-[760px] px-4 py-14">
        <h2 className="text-center font-display text-[28px] sm:text-[32px] font-extrabold tracking-tight text-[#09090B]">
          Questions students ask first
        </h2>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-zinc-200/90 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F8F9FB]/60 transition"
                >
                  <span className="font-display text-[15px] font-bold text-[#09090B]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#635BFF]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-[13.5px] leading-relaxed text-zinc-500 border-t border-zinc-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM GRADIENT CTA */}
      <section className="mx-auto max-w-[960px] px-4 py-10">
        <div className="rounded-[28px] pairly-cta-gradient px-6 py-12 sm:px-12 text-center text-white shadow-[0_24px_50px_-20px_rgba(99,91,255,0.6)]">
          <h2 className="font-display text-[32px] sm:text-[40px] font-extrabold tracking-tight">
            Swipe less. Vibe more.
          </h2>
          <p className="mx-auto mt-3 max-w-[460px] text-[15px] text-indigo-100">
            Good conversations do not need a profile picture. Verify your IARE
            campus status in under a minute.
          </p>
          <button
            type="button"
            onClick={() => navigate(user.verified ? '/lobby' : '/verify')}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-100 px-6 py-3 text-[14px] font-semibold text-[#09090B] transition cursor-pointer shadow-md"
          >
            {user.verified ? 'Go to Matching Lobby' : 'Continue with Google / IARE'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 3-COLUMN FOOTER */}
      <footer className="mt-10 border-t border-zinc-100 bg-white">
        <div className="mx-auto max-w-[960px] px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <PairlyLogo dark={false} />
              <p className="mt-3 text-[13px] leading-relaxed text-zinc-500 max-w-[300px]">
                orbit. · IARE — Vibes before faces. Independent community
                platform for verified 18+ students at Institute of Aeronautical
                Engineering, Dundigal.
              </p>
            </div>
            <div className="md:col-span-2 space-y-2 text-[13px]">
              <div className="font-semibold text-[#09090B]">Platform</div>
              <button
                type="button"
                onClick={() => navigate('/verify')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Verify Status
              </button>
              <button
                type="button"
                onClick={() => navigate('/interests')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Interest Graph
              </button>
              <button
                type="button"
                onClick={() => navigate('/lobby')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Matching Lobby
              </button>
            </div>
            <div className="md:col-span-2 space-y-2 text-[13px]">
              <div className="font-semibold text-[#09090B]">Community</div>
              <button
                type="button"
                onClick={() => navigate('/sparks')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Active Sparks
              </button>
              <button
                type="button"
                onClick={() => navigate('/shoutouts')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Shoutout Wall
              </button>
              <button
                type="button"
                onClick={() => navigate('/shoutouts')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Campus Vibe Card
              </button>
            </div>
            <div className="md:col-span-3 space-y-2 text-[13px]">
              <div className="font-semibold text-[#09090B]">Trust &amp; Safety</div>
              <button
                type="button"
                onClick={() => navigate('/safety')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Safety Architecture
              </button>
              <button
                type="button"
                onClick={() => navigate('/safety')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Privacy &amp; Deletion
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="block text-zinc-500 hover:text-[#09090B] cursor-pointer"
              >
                Admin Console
              </button>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-100 text-[12px] text-zinc-400">
            Independent student-built community for IARE. Not affiliated with or
            endorsed by any institution or administration.
          </div>
        </div>
      </footer>
    </div>
  );
}

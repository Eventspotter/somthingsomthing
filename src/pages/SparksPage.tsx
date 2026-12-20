import {
  ShieldCheck,
  Lock,
  Sparkles,
  MessageCircle,
  Award,
  VolumeX,
  Volume2,
  ArrowRight,
} from 'lucide-react';
import { usePairly } from '../context/PairlyContext';
import { BottomDock } from '../components/BottomDock';

export function SparksPage() {
  const { user, sparks, navigate, setActiveChatSparkId, updateSparkThread } =
    usePairly();

  // Unverified Hero Split View (matches Screenshot 3!)
  if (!user.verified) {
    return (
      <div className="mx-auto max-w-[960px] px-4 py-14 sm:py-20 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy & CTA */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-[#EEF0FF] px-3.5 py-1 text-[12px] font-semibold text-[#4F46E5]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified IARE · Community Only
            </div>

            <h1 className="mt-5 font-display text-[40px] sm:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#09090B]">
              7-day anonymous Sparks
            </h1>

            <p className="mt-4 text-[15px] leading-relaxed text-zinc-500">
              Your live IARE campus chats and mutually saved threads live in one
              focused workspace — complete with real-time replies, Song Swap
              previews, and Good-Vibe Karma.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/verify')}
                className="pairly-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-white cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                Verify Campus Status
              </button>
              <button
                type="button"
                onClick={() => navigate('/lobby')}
                className="rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-6 py-3 text-[14px] font-semibold text-[#09090B] cursor-pointer"
              >
                Explore Lobby
              </button>
            </div>

            <div className="mt-6 flex items-center gap-3 text-[12.5px] text-zinc-500">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B] px-3 py-1 text-[11.5px] font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                14 online
              </span>
              <span>Drop Hours live nightly · 21:00–00:30</span>
            </div>
          </div>

          {/* Right Inbox Feature Card */}
          <div className="lg:col-span-6 rounded-3xl border border-zinc-200/80 bg-[#F8F9FB] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[17px] font-bold text-[#09090B]">
                Inside your Sparks inbox
              </h2>
              <span className="rounded-full border border-indigo-200 bg-[#EEF0FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#4F46E5]">
                2 tokens / day
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#635BFF]">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#09090B]">
                    Keep Spark threads
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-zinc-500">
                    Text back anytime in saved threads — active conversations
                    automatically renew their 7-day window.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#09090B]">
                    Double opt-in reveal
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-zinc-500">
                    Swap real socials only after 15+ messages when both students
                    explicitly tap reveal.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#09090B]">
                    Good-Vibe Karma &amp; mute
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-zinc-500">
                    Collect anonymous endorsements, keep streaks alive, and mute
                    any thread quietly anytime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <BottomDock />
      </div>
    );
  }

  // Verified Sparks Inbox
  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 pb-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#635BFF]">
            7-Day Anonymous Continuity · {user.sparkTokensLeft} tokens left today
          </div>
          <h1 className="mt-1 font-display text-[30px] font-extrabold tracking-tight text-[#09090B]">
            Your Sparks inbox
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('/lobby')}
          className="pairly-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
        >
          Find New Match
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {sparks.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-zinc-200/90 bg-[#F8F9FB] p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF0FF] text-[#635BFF]">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="mt-4 font-display text-[20px] font-bold text-[#09090B]">
            No active Sparks yet
          </h2>
          <p className="mt-1.5 text-[14px] text-zinc-500 max-w-[400px] mx-auto">
            Enter the IARE Lobby queue to match with a peer — great conversations
            can be saved here for 7 days with auto-renewal.
          </p>
          <button
            type="button"
            onClick={() => navigate('/lobby')}
            className="pairly-btn-primary mt-5 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
          >
            Enter Matching Lobby
          </button>
        </div>
      ) : (
        <div className="mt-7 space-y-3.5">
          {sparks.map((sp) => (
            <div
              key={sp.id}
              className="rounded-2xl border border-zinc-200/90 bg-white p-5 flex flex-wrap items-center justify-between gap-4 hover:border-[#635BFF]/50 transition"
            >
              <div className="flex-1 min-w-[240px]">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[17px] font-bold text-[#09090B]">
                    {sp.peerAlias}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                    {sp.matchScore}% vibe
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {sp.daysRemaining}d left
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] text-zinc-500 truncate max-w-[520px]">
                  {sp.messages[sp.messages.length - 1]?.text}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {sp.sharedTags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[#EEF0FF] px-2 py-0.5 text-[11px] font-semibold text-[#4F46E5]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateSparkThread(sp.id, (t) => ({
                      ...t,
                      karmaGiven: !t.karmaGiven,
                    }))
                  }
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[12px] font-semibold cursor-pointer ${
                    sp.karmaGiven
                      ? 'border-amber-300 bg-amber-50 text-amber-700'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  {sp.karmaGiven ? 'Karma Sent' : 'Karma'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateSparkThread(sp.id, (t) => ({ ...t, muted: !t.muted }))
                  }
                  className="rounded-full border border-zinc-200 bg-white p-2 text-zinc-500 hover:bg-zinc-50 cursor-pointer"
                  title={sp.muted ? 'Unmute thread' : 'Mute thread'}
                >
                  {sp.muted ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveChatSparkId(sp.id);
                    navigate('/chat');
                  }}
                  className="rounded-full bg-[#09090B] hover:bg-zinc-800 px-4 py-1.5 text-[12.5px] font-semibold text-white cursor-pointer"
                >
                  Open Chat
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <BottomDock />
    </div>
  );
}

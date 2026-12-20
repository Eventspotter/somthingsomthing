import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Send,
  Heart,
  Music2,
  Timer,
  Flag,
  Sparkles,
  ShieldAlert,
  Unlock,
  CheckCircle2,
  Play,
  Pause,
} from 'lucide-react';
import { usePairly } from '../context/PairlyContext';
import {
  SIMULATED_PEERS,
  SONG_SWAP_TRACKS,
  VIBE_CHECK_PROMPTS,
} from '../data/iareData';

const PII_REGEX =
  /(\b\d{10}\b|\b\d{2}95[15][aA]\d{2}[a-zA-Z0-9]{2}\b|@[a-zA-Z0-9._]{3,}|instagram|whatsapp|snapchat)/i;
const TOXIC_REGEX = /\b(idiot|stupid|hate you|shut up|loser)\b/i;

export function ChatRoomPage() {
  const {
    user,
    sparks,
    activeChatSparkId,
    updateSparkThread,
    navigate,
    addReport,
  } = usePairly();

  const thread =
    sparks.find((s) => s.id === activeChatSparkId) || sparks[0] || null;

  const [input, setInput] = useState('');
  const [guardWarning, setGuardWarning] = useState<string | null>(null);
  const [activeWidget, setActiveWidget] = useState<
    null | 'vibe' | 'song' | 'pomo' | 'report'
  >(null);
  const [pomoSecs, setPomoSecs] = useState(25 * 60);
  const [pomoOn, setPomoOn] = useState(false);
  const [reportReason, setReportReason] = useState(
    'Unsolicited PII / roll-number request'
  );

  useEffect(() => {
    if (!pomoOn) return;
    const id = window.setInterval(() => {
      setPomoSecs((s) => (s > 0 ? s - 1 : 25 * 60));
    }, 1000);
    return () => window.clearInterval(id);
  }, [pomoOn]);

  if (!thread) {
    return (
      <div className="mx-auto max-w-[600px] px-4 py-20 text-center">
        <h1 className="font-display text-[24px] font-bold text-[#09090B]">
          No active room yet
        </h1>
        <p className="mt-2 text-[14px] text-zinc-500">
          Head to the IARE Lobby to enter the matching queue.
        </p>
        <button
          type="button"
          onClick={() => navigate('/lobby')}
          className="pairly-btn-primary mt-5 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
        >
          Back to Lobby
        </button>
      </div>
    );
  }

  const peerMeta =
    SIMULATED_PEERS.find((p) => p.alias === thread.peerAlias) ||
    SIMULATED_PEERS[0];

  const sendText = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;

    if (TOXIC_REGEX.test(clean)) {
      setGuardWarning(
        'Pre-send toxicity filter blocked this message. 3 blocked attempts trigger Strike 1 (2h cooldown).'
      );
      return;
    }

    if (PII_REGEX.test(clean) && thread.messageCount < 15) {
      setGuardWarning(
        'PII Leak Nudge: Avoid sharing phone numbers, IARE roll numbers, or social handles early. Wait for Mutual Reveal!'
      );
      return;
    }

    setGuardWarning(null);
    const nowTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    updateSparkThread(thread.id, (t) => ({
      ...t,
      messageCount: t.messageCount + 1,
      messages: [
        ...t.messages,
        {
          id: 'm-' + Date.now(),
          sender: 'me',
          text: clean,
          timestamp: nowTime,
        },
      ],
    }));
    setInput('');

    // Simulated peer reply
    window.setTimeout(() => {
      const replyIdx =
        (thread.messages.filter((m) => m.sender === 'peer').length) %
        peerMeta.replies.length;
      updateSparkThread(thread.id, (t) => ({
        ...t,
        messageCount: t.messageCount + 1,
        messages: [
          ...t.messages,
          {
            id: 'p-' + Date.now(),
            sender: 'peer',
            text: peerMeta.replies[replyIdx],
            timestamp: new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ],
      }));
    }, 900);
  };

  const handleVibePick = (question: string, pick: string, peerPick: string) => {
    updateSparkThread(thread.id, (t) => ({
      ...t,
      messageCount: t.messageCount + 1,
      messages: [
        ...t.messages,
        {
          id: 'vc-' + Date.now(),
          sender: 'system',
          type: 'vibecheck',
          text: `Vibe Check: "${question}" — You picked ${pick} · ${t.peerAlias} picked ${peerPick}`,
          timestamp: 'now',
        },
      ],
    }));
    setActiveWidget(null);
  };

  const handleSongDrop = (title: string, artist: string) => {
    updateSparkThread(thread.id, (t) => ({
      ...t,
      messageCount: t.messageCount + 1,
      messages: [
        ...t.messages,
        {
          id: 'sg-' + Date.now(),
          sender: 'me',
          type: 'song',
          text: `Dropped a 30s synced Song Swap: ${title} (${artist})`,
          timestamp: 'now',
        },
      ],
    }));
    setActiveWidget(null);
  };

  const handleMutualReveal = () => {
    updateSparkThread(thread.id, (t) => ({
      ...t,
      mutualRevealMe: true,
      mutualRevealPeer: true,
      messages: [
        ...t.messages,
        {
          id: 'rev-' + Date.now(),
          sender: 'system',
          text: `Double opt-in reveal unlocked! ${t.peerAlias} shared: ${
            t.peerHandle || '@iare_peer_verified'
          }`,
          timestamp: 'now',
        },
      ],
    }));
  };

  const handleSubmitReport = () => {
    addReport({
      id: 'RPT-' + Math.floor(4100 + Math.random() * 899),
      reportedAlias: thread.peerAlias,
      reporterAlias: user.alias,
      reason: reportReason,
      createdAt: 'just now',
      status: 'pending',
      strikesAfter: 1,
      encryptedHash: 'aes256gcm:' + Math.random().toString(16).slice(2, 10),
      decryptedSnapshot: thread.messages.slice(-5).map((m) => ({
        sender: m.sender === 'me' ? user.alias : thread.peerAlias,
        text: m.text,
        time: m.timestamp,
      })),
    });
    setActiveWidget(null);
    navigate('/lobby');
  };

  const formatTimer = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(
      2,
      '0'
    )}`;

  return (
    <div className="mx-auto max-w-[820px] px-4 py-6 pb-14">
      <div className="rounded-3xl border border-zinc-200/90 bg-white overflow-hidden shadow-[0_14px_40px_-20px_rgba(0,0,0,0.08)] flex flex-col min-h-[76vh]">
        {/* Chat Header */}
        <div className="border-b border-zinc-100 bg-[#F8F9FB] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/sparks')}
              className="rounded-full border border-zinc-200 bg-white p-2 text-zinc-600 hover:bg-zinc-50 cursor-pointer"
              aria-label="Back to Sparks"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-[17px] font-bold text-[#09090B]">
                  {thread.peerAlias}
                </h1>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                  {thread.matchScore}% match
                </span>
              </div>
              <div className="text-[12px] text-zinc-500">
                Verified IARE Student · Department Hidden ·{' '}
                {thread.sharedTags.join(' · ')}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleMutualReveal}
              disabled={thread.mutualRevealMe}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                thread.mutualRevealMe
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-[#EEF0FF] text-[#4F46E5] hover:bg-indigo-100'
              }`}
            >
              {thread.mutualRevealMe ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Revealed
                </>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5" /> Mutual Reveal (
                  {Math.min(thread.messageCount, 15)}/15)
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveWidget(activeWidget === 'report' ? null : 'report')
              }
              className="rounded-full border border-zinc-200 bg-white hover:border-rose-300 hover:text-rose-600 p-2 text-zinc-500 transition cursor-pointer"
              title="1-Tap Encrypted Report"
            >
              <Flag className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Feature Toolbar */}
        <div className="border-b border-zinc-100 px-5 py-2.5 flex flex-wrap items-center gap-2 bg-white">
          <button
            type="button"
            onClick={() =>
              setActiveWidget(activeWidget === 'vibe' ? null : 'vibe')
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
              activeWidget === 'vibe'
                ? 'bg-[#09090B] text-white'
                : 'bg-[#F8F9FB] text-zinc-700 hover:bg-zinc-100'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-[#635BFF]" /> 60s Vibe Check
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveWidget(activeWidget === 'song' ? null : 'song')
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
              activeWidget === 'song'
                ? 'bg-[#09090B] text-white'
                : 'bg-[#F8F9FB] text-zinc-700 hover:bg-zinc-100'
            }`}
          >
            <Music2 className="w-3.5 h-3.5 text-[#635BFF]" /> 30s Song Swap
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveWidget(activeWidget === 'pomo' ? null : 'pomo')
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
              activeWidget === 'pomo'
                ? 'bg-[#09090B] text-white'
                : 'bg-[#F8F9FB] text-zinc-700 hover:bg-zinc-100'
            }`}
          >
            <Timer className="w-3.5 h-3.5 text-[#635BFF]" /> Pomodoro{' '}
            {pomoOn ? `(${formatTimer(pomoSecs)})` : 'Sync'}
          </button>
          <span className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600">
            <Sparkles className="w-3.5 h-3.5" /> Saved to 7-Day Sparks
          </span>
        </div>

        {/* Active Widget Drawer */}
        {activeWidget === 'vibe' && (
          <div className="border-b border-zinc-100 bg-[#EEF0FF]/45 p-4 space-y-2.5">
            <div className="text-[12px] font-semibold text-[#4F46E5]">
              Pick a 60s Vibe Check card to reveal simultaneously:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {VIBE_CHECK_PROMPTS.map((vc) => (
                <div
                  key={vc.id}
                  className="rounded-xl border border-indigo-200/70 bg-white p-3"
                >
                  <div className="text-[12.5px] font-bold text-[#09090B]">
                    {vc.question}
                  </div>
                  <div className="mt-2 flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleVibePick(vc.question, vc.optionA, vc.optionA)
                      }
                      className="rounded-lg bg-[#F8F9FB] hover:bg-[#EEF0FF] px-2.5 py-1.5 text-[12px] font-medium text-left cursor-pointer"
                    >
                      {vc.optionA}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleVibePick(vc.question, vc.optionB, vc.optionA)
                      }
                      className="rounded-lg bg-[#F8F9FB] hover:bg-[#EEF0FF] px-2.5 py-1.5 text-[12px] font-medium text-left cursor-pointer"
                    >
                      {vc.optionB}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeWidget === 'song' && (
          <div className="border-b border-zinc-100 bg-[#EEF0FF]/45 p-4">
            <div className="text-[12px] font-semibold text-[#4F46E5] mb-2">
              Drop a synced 30s audio preview into chat:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SONG_SWAP_TRACKS.map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => handleSongDrop(tr.title, tr.artist)}
                  className="rounded-xl border border-indigo-200/70 bg-white hover:border-[#635BFF] p-3 text-left transition cursor-pointer"
                >
                  <div className="text-[13px] font-bold text-[#09090B]">
                    {tr.title}
                  </div>
                  <div className="text-[11.5px] text-zinc-500 mt-0.5">
                    {tr.artist}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeWidget === 'pomo' && (
          <div className="border-b border-zinc-100 bg-[#F8F9FB] px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[24px] font-bold text-[#09090B]">
                {formatTimer(pomoSecs)}
              </span>
              <span className="text-[12.5px] text-zinc-500">
                25/5 Synced Focus Block · Shared Lo-Fi Rain
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPomoOn((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B] px-4 py-1.5 text-[12px] font-semibold text-white cursor-pointer"
            >
              {pomoOn ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> Start Sync
                </>
              )}
            </button>
          </div>
        )}

        {activeWidget === 'report' && (
          <div className="border-b border-rose-200 bg-rose-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex-1 min-w-[220px]">
              <div className="text-[12.5px] font-bold text-rose-700">
                1-Tap AES-256-GCM Encrypted Report (freezes last 30 messages)
              </div>
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-[12.5px]"
              >
                <option>Unsolicited PII / roll-number request</option>
                <option>Harassment or disrespectful messages</option>
                <option>Spam or external link solicitation</option>
              </select>
            </div>
            <button
              type="button"
              onClick={handleSubmitReport}
              className="rounded-full bg-rose-600 hover:bg-rose-700 px-4 py-2 text-[12.5px] font-semibold text-white cursor-pointer"
            >
              Freeze &amp; Report to Admin
            </button>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[420px]">
          {/* Icebreakers */}
          {thread.messages.length <= 2 && (
            <div className="rounded-2xl border border-zinc-200/80 bg-[#F8F9FB] p-3.5">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-zinc-400">
                Tailored Icebreakers
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  `What's your top pick in ${thread.sharedTags[0] || 'Lo-Fi & Chill'} right now?`,
                  'Surviving IARE mid-sems or chilling this week?',
                  'Hot Canteen Chai or Iced Cold Coffee at 2 AM?',
                ].map((ice) => (
                  <button
                    key={ice}
                    type="button"
                    onClick={() => sendText(ice)}
                    className="rounded-xl border border-zinc-200 bg-white hover:border-[#635BFF] px-3 py-1.5 text-[12.5px] text-zinc-700 transition cursor-pointer"
                  >
                    {ice}
                  </button>
                ))}
              </div>
            </div>
          )}

          {thread.messages.map((msg) => {
            if (msg.sender === 'system') {
              return (
                <div key={msg.id} className="text-center">
                  <span className="inline-block rounded-full bg-[#F8F9FB] border border-zinc-200/80 px-3.5 py-1 text-[11.5px] text-zinc-500">
                    {msg.text}
                  </span>
                </div>
              );
            }
            const isMe = msg.sender === 'me';
            return (
              <div
                key={msg.id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed ${
                    isMe
                      ? 'bg-[#635BFF] text-white rounded-br-md'
                      : 'bg-[#F4F5F7] text-[#09090B] rounded-bl-md'
                  }`}
                >
                  <div>{msg.text}</div>
                  <div
                    className={`mt-1 text-[10px] font-mono ${
                      isMe ? 'text-indigo-200 text-right' : 'text-zinc-400'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guard Warning */}
        {guardWarning && (
          <div className="mx-5 mb-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 flex items-center gap-2 text-[12px] text-amber-800">
            <ShieldAlert className="w-4 h-4 shrink-0 text-amber-600" />
            <span>{guardWarning}</span>
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendText(input);
          }}
          className="border-t border-zinc-100 p-4 flex items-center gap-2.5 bg-white"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message anonymously (pre-send toxicity & PII guard active)..."
            className="flex-1 rounded-full border border-zinc-200 bg-[#F8F9FB] px-4 py-2.5 text-[13.5px] text-[#09090B] placeholder:text-zinc-400 focus:border-[#635BFF] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="pairly-btn-primary inline-flex items-center justify-center rounded-full h-10 w-10 text-white cursor-pointer shrink-0"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

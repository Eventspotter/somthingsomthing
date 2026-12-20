import { useState } from 'react';
import { Send, MessageSquare, ChevronDown, Flag } from 'lucide-react';
import { usePairly } from '../context/PairlyContext';
import { type ShoutoutCategory } from '../data/iareData';
import { VibeCardGenerator } from '../components/VibeCardGenerator';
import { BottomDock } from '../components/BottomDock';

const CATEGORIES: ShoutoutCategory[] = ['Music', 'Study', 'Campus', 'Dramas'];

export function ShoutoutsPage() {
  const {
    user,
    navigate,
    shoutouts,
    addShoutout,
    toggleReaction,
    addReply,
    flagShoutout,
  } = usePairly();

  const [composerCat, setComposerCat] = useState<ShoutoutCategory>('Music');
  const [composerText, setComposerText] = useState('');
  const [filterCat, setFilterCat] = useState<'All' | ShoutoutCategory>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'liked' | 'discussed'>(
    'newest'
  );
  const [openRepliesId, setOpenRepliesId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  const handlePost = () => {
    if (!user.verified || !composerText.trim()) return;
    addShoutout(composerCat, composerText);
    setComposerText('');
  };

  const filtered = shoutouts
    .filter((p) => (filterCat === 'All' ? true : p.category === filterCat))
    .sort((a, b) => {
      if (sortBy === 'liked') {
        const sumA =
          a.reactions.heart +
          a.reactions.fire +
          a.reactions.laugh +
          a.reactions.hands;
        const sumB =
          b.reactions.heart +
          b.reactions.fire +
          b.reactions.laugh +
          b.reactions.hands;
        return sumB - sumA;
      }
      if (sortBy === 'discussed') return b.replies.length - a.replies.length;
      return b.createdAt - a.createdAt;
    });

  return (
    <div className="mx-auto max-w-[980px] px-4 py-10 pb-28">
      <div>
        <h1 className="font-display text-[32px] sm:text-[36px] font-extrabold tracking-tight text-[#09090B]">
          Alias shoutout wall
        </h1>
        <p className="mt-1.5 text-[14.5px] text-zinc-500 max-w-[540px]">
          Pre-screened anonymous notes from verified IARE students — react,
          reply inline, edit your own posts, or flag anything unsafe.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Feed & Composer */}
        <div className="lg:col-span-8 space-y-6">
          {/* Composer Card */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-[0_8px_28px_-14px_rgba(0,0,0,0.06)]">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setComposerCat(cat)}
                  className={`rounded-xl px-3.5 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                    composerCat === cat
                      ? 'bg-[#09090B] text-white'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={composerText}
              onChange={(e) => setComposerText(e.target.value)}
              disabled={!user.verified}
              placeholder="Write a campus shoutout (song recs, IARE study props, drama hot takes)..."
              className="mt-3.5 w-full resize-none rounded-2xl border border-zinc-200/80 bg-[#F8F9FB] p-3.5 text-[13.5px] text-[#09090B] placeholder:text-zinc-400 focus:border-[#635BFF] focus:bg-white focus:outline-none disabled:cursor-not-allowed"
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              {user.verified ? (
                <span className="font-mono text-[11.5px] text-zinc-500">
                  Posting as <strong className="text-[#09090B]">{user.alias}</strong>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('/verify')}
                  className="text-[13px] font-semibold text-[#635BFF] hover:underline cursor-pointer"
                >
                  Verify first to post
                </button>
              )}

              <button
                type="button"
                disabled={!user.verified || !composerText.trim()}
                onClick={handlePost}
                className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[13px] font-semibold transition ${
                  user.verified && composerText.trim()
                    ? 'pairly-btn-primary text-white cursor-pointer'
                    : 'bg-[#C4BFFF] text-white cursor-not-allowed'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                Post Shoutout
              </button>
            </div>
          </div>

          {/* Filter & Sort Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-zinc-200/80 bg-[#F8F9FB] p-1">
              {(['All', ...CATEGORIES] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilterCat(c)}
                  className={`rounded-xl px-3.5 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                    filterCat === c
                      ? 'bg-[#09090B] text-white'
                      : 'text-zinc-600 hover:text-[#09090B]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-[12.5px] text-zinc-500">
              <span>Sort</span>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'newest' | 'liked' | 'discussed')
                }
                className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#09090B] focus:outline-none"
              >
                <option value="newest">Newest</option>
                <option value="liked">Most Liked</option>
                <option value="discussed">Most Discussed</option>
              </select>
            </div>
          </div>

          {/* 2-Column Shoutout Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map((post) => {
              const isOpen = openRepliesId === post.id;
              return (
                <article
                  key={post.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between transition ${
                    post.tinted
                      ? 'border-indigo-200/70 bg-[#F4F3FF]/65'
                      : 'border-zinc-200/90 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <div>
                        <span className="font-semibold text-[#09090B]">
                          {post.category}
                        </span>
                        <span className="mx-1.5 text-zinc-300">·</span>
                        <span className="text-zinc-400">{post.timeAgo}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => flagShoutout(post.id)}
                        className={`text-zinc-300 hover:text-rose-500 cursor-pointer ${
                          post.flagged ? 'text-rose-500' : ''
                        }`}
                        title={post.flagged ? 'Flagged for review' : 'Flag note'}
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#09090B]">
                      {post.text}
                    </p>

                    {/* Reactions */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(
                        [
                          ['heart', '❤️'],
                          ['fire', '🔥'],
                          ['laugh', '😂'],
                          ['hands', '🙌'],
                        ] as const
                      ).map(([key, emoji]) => {
                        const active = post.userReactions.includes(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleReaction(post.id, key)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[12px] font-medium transition cursor-pointer ${
                              active
                                ? 'border-[#635BFF] bg-[#EEF0FF] text-[#4F46E5]'
                                : 'border-zinc-200/80 bg-white text-zinc-600 hover:border-zinc-300'
                            }`}
                          >
                            <span>{emoji}</span>
                            <span className="font-mono text-[11px]">
                              {post.reactions[key]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 pt-3 border-t border-zinc-200/70">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-zinc-500 font-medium">
                        {post.alias}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenRepliesId(isOpen ? null : post.id)
                        }
                        className="inline-flex items-center gap-1 font-semibold text-[#09090B] hover:text-[#635BFF] cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Reply {post.replies.length > 0 ? `(${post.replies.length})` : ''}
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-3 space-y-2 pt-2 border-t border-zinc-100">
                        {post.replies.map((rep) => (
                          <div
                            key={rep.id}
                            className="rounded-xl bg-white/90 border border-zinc-100 p-2.5 text-[12.5px]"
                          >
                            <div className="flex items-center justify-between text-[11px] text-zinc-400">
                              <span className="font-semibold text-zinc-700">
                                {rep.alias}
                              </span>
                              <span>{rep.timeAgo}</span>
                            </div>
                            <p className="mt-1 text-zinc-600">{rep.text}</p>
                          </div>
                        ))}

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!replyDraft.trim()) return;
                            addReply(post.id, replyDraft);
                            setReplyDraft('');
                          }}
                          className="flex gap-1.5"
                        >
                          <input
                            type="text"
                            value={replyDraft}
                            onChange={(e) => setReplyDraft(e.target.value)}
                            placeholder="Write an inline reply..."
                            className="flex-1 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-[12px] focus:border-[#635BFF] focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="rounded-xl bg-[#09090B] px-3 py-1.5 text-[11.5px] font-semibold text-white cursor-pointer"
                          >
                            Send
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Sticky Campus Vibe Card */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <VibeCardGenerator />
        </div>
      </div>

      <BottomDock />
    </div>
  );
}

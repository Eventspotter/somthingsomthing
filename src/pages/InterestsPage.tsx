import { useState } from 'react';
import { Lock, Star, Check, ArrowRight } from 'lucide-react';
import { usePairly } from '../context/PairlyContext';
import { VIBE_CATEGORIES } from '../data/iareData';
import { BottomDock } from '../components/BottomDock';

export function InterestsPage() {
  const { user, navigate, updateInterests } = usePairly();
  const [selected, setSelected] = useState<string[]>(user.selectedTags);
  const [boosted, setBoosted] = useState<string[]>(user.boostedTags);
  const [activeCat, setActiveCat] = useState(VIBE_CATEGORIES[0].id);

  // Unverified Gate View (exact match to Screenshot 2)
  if (!user.verified) {
    return (
      <div className="mx-auto max-w-[960px] px-4 py-16 sm:py-24 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Gate Card */}
          <div className="lg:col-span-5 rounded-3xl border border-zinc-200/90 bg-white p-7 sm:p-8 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.07)]">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF0FF] text-[#635BFF]">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="mt-5 font-display text-[26px] font-extrabold tracking-tight text-[#09090B]">
              Verify first to pick interests
            </h1>
            <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-500">
              Your verified IARE / Google account unlocks the full vibe graph,
              2× Must-Match boosts, and mutual-preference campus routing.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/verify')}
                className="pairly-btn-primary rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
              >
                Go to Verification
              </button>
              <button
                type="button"
                onClick={() => navigate('/lobby')}
                className="rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-5 py-2.5 text-[13.5px] font-semibold text-[#09090B] cursor-pointer"
              >
                Back to Lobby
              </button>
            </div>
          </div>

          {/* Right 6 Vibe Categories Overview Card */}
          <div className="lg:col-span-7 rounded-3xl border border-zinc-200/80 bg-[#F8F9FB] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[17px] font-bold text-[#09090B]">
                6 vibe categories
              </h2>
              <span className="rounded-full border border-indigo-200 bg-[#EEF0FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#4F46E5]">
                2.0× dual-boost
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {VIBE_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-zinc-200/80 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[14px] font-bold text-[#09090B]">
                      {cat.name}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {cat.tags.length} tags
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-zinc-500 truncate">
                    {cat.preview}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[12.5px] leading-relaxed text-zinc-500">
              Pick 5–15 tags across at least 2 categories. Star up to 3
              Must-Match interests to double their queue matching weight.
            </p>
          </div>
        </div>
        <BottomDock />
      </div>
    );
  }

  // Verified Interactive 108-Tag Picker
  const toggleTag = (tag: string) => {
    if (selected.includes(tag)) {
      setSelected((prev) => prev.filter((t) => t !== tag));
      setBoosted((prev) => prev.filter((t) => t !== tag));
    } else {
      if (selected.length >= 15) return;
      setSelected((prev) => [...prev, tag]);
    }
  };

  const toggleBoost = (tag: string) => {
    if (!selected.includes(tag)) return;
    if (boosted.includes(tag)) {
      setBoosted((prev) => prev.filter((t) => t !== tag));
    } else if (boosted.length < 3) {
      setBoosted((prev) => [...prev, tag]);
    }
  };

  const categoriesCovered = VIBE_CATEGORIES.filter((c) =>
    c.tags.some((t) => selected.includes(t))
  ).length;
  const canSave = selected.length >= 5 && categoriesCovered >= 2;

  const currentCategory =
    VIBE_CATEGORIES.find((c) => c.id === activeCat) || VIBE_CATEGORIES[0];

  const handleSave = () => {
    if (!canSave) return;
    updateInterests(selected, boosted);
    navigate('/lobby');
  };

  return (
    <div className="mx-auto max-w-[960px] px-4 py-10 pb-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#635BFF]">
            108 Curated IARE Tags · Weighted Vibe Graph
          </div>
          <h1 className="mt-1 font-display text-[28px] sm:text-[32px] font-extrabold tracking-tight text-[#09090B]">
            Build your vibe graph
          </h1>
          <p className="mt-1 text-[14px] text-zinc-500">
            Pick 5–15 tags across at least 2 categories, then star up to 3
            Must-Match interests for 2.0× dual-boost scoring.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-[12px]">
          <span
            className={`rounded-full px-3 py-1 border ${
              selected.length >= 5
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-[#F8F9FB] border-zinc-200 text-zinc-600'
            }`}
          >
            {selected.length}/15 tags
          </span>
          <span className="rounded-full bg-[#EEF0FF] border border-indigo-200 px-3 py-1 text-[#4F46E5]">
            ★ {boosted.length}/3 boosted
          </span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {VIBE_CATEGORIES.map((cat) => {
          const count = cat.tags.filter((t) => selected.includes(t)).length;
          const active = cat.id === activeCat;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition cursor-pointer inline-flex items-center gap-2 ${
                active
                  ? 'bg-[#09090B] text-white'
                  : 'bg-[#F8F9FB] border border-zinc-200 text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              {cat.name}
              {count > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-[#EEF0FF] text-[#4F46E5]'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tag Grid */}
      <div className="mt-5 rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-[17px] font-bold text-[#09090B]">
            {currentCategory.name}
          </h2>
          <span className="font-mono text-[11.5px] text-zinc-400">
            Click tag to select · Tap ★ to 2.0× boost
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {currentCategory.tags.map((tag) => {
            const isSel = selected.includes(tag);
            const isBoost = boosted.includes(tag);
            return (
              <div
                key={tag}
                className={`inline-flex items-center rounded-xl border transition ${
                  isBoost
                    ? 'border-[#635BFF] bg-[#EEF0FF] text-[#4F46E5]'
                    : isSel
                    ? 'border-[#09090B] bg-[#09090B] text-white'
                    : 'border-zinc-200 bg-[#F8F9FB] text-zinc-700 hover:border-zinc-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className="px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isSel && <Check className="w-3.5 h-3.5" />}
                  {tag}
                </button>
                {isSel && (
                  <button
                    type="button"
                    onClick={() => toggleBoost(tag)}
                    title={
                      isBoost
                        ? 'Remove 2.0× boost'
                        : 'Star for 2.0× Must-Match boost'
                    }
                    className={`pr-2.5 pl-1 py-2 cursor-pointer ${
                      isBoost
                        ? 'text-[#635BFF]'
                        : 'text-zinc-400 hover:text-amber-400'
                    }`}
                  >
                    <Star
                      className="w-3.5 h-3.5"
                      fill={isBoost ? 'currentColor' : 'none'}
                    />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Save Bar */}
      <div className="mt-6 rounded-2xl border border-zinc-200/80 bg-[#F8F9FB] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="text-[13px] text-zinc-600">
          {canSave ? (
            <span className="font-medium text-emerald-700">
              Ready! {selected.length} tags across {categoriesCovered} categories
              ({boosted.length} boosted).
            </span>
          ) : (
            <span>
              Select at least <strong>5 tags</strong> across{' '}
              <strong>2+ categories</strong> to enter the queue.
            </span>
          )}
        </div>
        <button
          type="button"
          disabled={!canSave}
          onClick={handleSave}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold transition ${
            canSave
              ? 'pairly-btn-primary text-white cursor-pointer'
              : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
          }`}
        >
          Save Graph &amp; Go to Lobby
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <BottomDock />
    </div>
  );
}

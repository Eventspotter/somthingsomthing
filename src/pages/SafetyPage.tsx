import { useState } from 'react';
import { ShieldCheck, Lock, Trash2, CheckCircle2 } from 'lucide-react';
import { usePairly } from '../context/PairlyContext';

type SectionId = 'matching' | 'privacy' | 'safety' | 'terms';

const SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'matching', label: 'How Matching Works' },
  { id: 'privacy', label: 'Verification & Privacy Vault' },
  { id: 'safety', label: '5-Layer Safety & 3-Strike Bans' },
  { id: 'terms', label: 'Terms & Account Deletion' },
];

export function SafetyPage() {
  const { user, purgeAccount } = usePairly();
  const [active, setActive] = useState<SectionId>('matching');
  const [purged, setPurged] = useState(false);

  const scrollTo = (id: SectionId) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-10 pb-24">
      {/* Lavender Hero Banner (matches Screenshot 5) */}
      <div className="rounded-3xl border border-indigo-200/70 bg-[#F4F3FF]/80 px-6 py-8 sm:px-9 sm:py-10">
        <div className="text-[12.5px] font-semibold text-[#635BFF]">
          Documentation &amp; Trust
        </div>
        <h1 className="mt-2 font-display text-[32px] sm:text-[38px] font-extrabold tracking-tight text-[#09090B]">
          Safety, privacy, and matching rules
        </h1>
        <p className="mt-2 max-w-[560px] text-[14.5px] leading-relaxed text-zinc-600">
          Clear, plain-language documentation explaining how orbit. for IARE
          verifies campus peers, protects anonymity, and enforces moderation.
        </p>
      </div>

      {/* 3-Column Documentation Layout */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Navigation Pills */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-1.5">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              className={`w-full text-left rounded-xl px-4 py-2.5 text-[13px] font-semibold transition cursor-pointer ${
                active === sec.id
                  ? 'bg-[#09090B] text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-[#09090B]'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </aside>

        {/* Center Documentation Body */}
        <main className="lg:col-span-6 space-y-12">
          <section id="matching" className="scroll-mt-24">
            <h2 className="font-display text-[22px] font-extrabold text-[#09090B]">
              How Matching Works
            </h2>
            <p className="mt-1 text-[13.5px] font-medium text-[#635BFF]">
              Deterministic weighted interest similarity across 6 curated campus
              categories.
            </p>
            <div className="mt-4 space-y-3.5 text-[14px] leading-relaxed text-zinc-600">
              <p>
                Every verified IARE student chooses their match preference
                (Opposite Gender, Same Gender, or Any Gender) inside their
                community before entering the queue. Matching is strictly
                mutual, your own onboarding gender stays locked for 30 days, and
                same-department matches are hidden by default.
              </p>
              <p>
                Shared tags are scored with a weighted overlap formula: tags
                boosted by both students count <strong>2.0×</strong>, boosted by
                one count <strong>1.5×</strong>, and standard overlaps count{' '}
                <strong>1.0×</strong>. During exam weeks, SOS Study Mode
                multiplies Study &amp; Academics tags by <strong>1.5×</strong>.
              </p>
              <p>
                To keep wait times honest, the queue relaxes in stages: Strict
                (0–15s), Medium (15–30s), Broad (30–45s), and Prompted (45s+).
                Zero-overlap matches never happen silently without both students
                opting in.
              </p>
            </div>
          </section>

          <section id="privacy" className="scroll-mt-24 pt-6 border-t border-zinc-100">
            <h2 className="font-display text-[22px] font-extrabold text-[#09090B]">
              Verification &amp; Privacy Vault
            </h2>
            <p className="mt-1 text-[13.5px] font-medium text-[#635BFF]">
              Zero emails or roll numbers ever leave the server or appear in
              chat.
            </p>
            <div className="mt-4 space-y-3.5 text-[14px] leading-relaxed text-zinc-600">
              <p>
                Verification works with your <code className="font-mono">@iare.ac.in</code>{' '}
                or verified Google account. Emails are normalized with{' '}
                <code className="font-mono">+tag</code> alias stripping and
                immediately converted to HMAC-SHA256 hashes (<code className="font-mono">emailHash</code>{' '}
                and <code className="font-mono">rollNumberHash</code>) solely for
                duplicate prevention and ban enforcement.
              </p>
              <p>
                No Student ID photos, selfies, or document uploads are ever
                collected. Peers only ever see your rotating alias (e.g.{' '}
                <em>Velvet Synthwave #42</em>) and shared interest tags.
              </p>
            </div>
          </section>

          <section id="safety" className="scroll-mt-24 pt-6 border-t border-zinc-100">
            <h2 className="font-display text-[22px] font-extrabold text-[#09090B]">
              5-Layer Safety &amp; 3-Strike Bans
            </h2>
            <p className="mt-1 text-[13.5px] font-medium text-[#635BFF]">
              Built for respectful IARE campus conversations from message one.
            </p>
            <div className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-zinc-600">
              {[
                [
                  'Layer 1 · Entry Gate',
                  'Verified sign-in, HMAC email & roll-number hash deduplication, and 1 active session per student.',
                ],
                [
                  'Layer 2 · Pre-Send Filter',
                  'Blocks toxicity, external spam links, and explicit requests before they ever reach the other student.',
                ],
                [
                  'Layer 3 · PII Leak Nudge',
                  'Real-time warnings if phone numbers, IARE roll numbers, hostel room numbers, or social handles are typed in the first 2 minutes.',
                ],
                [
                  'Layer 4 · One-Tap Encrypted Report',
                  'Terminates chat immediately, blocks rematching permanently, and freezes only the last 30 messages with AES-256-GCM encryption. Resolved reports auto-purge after 30 days.',
                ],
                [
                  'Layer 5 · 3-Strike Engine',
                  'Soft Nudge (2 blocked msgs) → Strike 1 (2h cooldown) → Strike 2 (24h suspension) → Strike 3 (permanent hash ban).',
                ],
              ].map(([title, body]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-zinc-200/80 bg-[#F8F9FB] p-4"
                >
                  <div className="font-display font-bold text-[#09090B]">
                    {title}
                  </div>
                  <p className="mt-1 text-zinc-600">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="terms" className="scroll-mt-24 pt-6 border-t border-zinc-100">
            <h2 className="font-display text-[22px] font-extrabold text-[#09090B]">
              Terms &amp; Account Deletion
            </h2>
            <p className="mt-1 text-[13.5px] font-medium text-[#635BFF]">
              Independent student community disclaimer and 1-click purge.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-zinc-600">
              orbit. for IARE is an independent 18+ student-built community and
              is not affiliated with or endorsed by the Institute of Aeronautical
              Engineering administration. Normal chat history auto-wipes when a
              session closes unless both students save it as a 7-day Spark.
            </p>

            <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50/50 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-display text-[15px] font-bold text-[#09090B]">
                  1-Click Account Purge
                </div>
                <p className="text-[12.5px] text-zinc-600 mt-0.5">
                  Deletes your alias, interest graph, and local Sparks
                  immediately.
                </p>
              </div>
              {purged ? (
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" /> Account purged
                </span>
              ) : (
                <button
                  type="button"
                  disabled={!user.verified}
                  onClick={() => {
                    purgeAccount();
                    setPurged(true);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                    user.verified
                      ? 'bg-rose-600 hover:bg-rose-700 text-white cursor-pointer'
                      : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete My Account
                </button>
              )}
            </div>
          </section>
        </main>

        {/* Right Sidebar: ON THIS PAGE + Zero-Leakage Defaults */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-zinc-400">
              ON THIS PAGE
            </div>
            <div className="mt-3 space-y-1">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollTo(sec.id)}
                  className={`w-full text-left rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition cursor-pointer ${
                    active === sec.id
                      ? 'bg-[#EEF0FF] text-[#4F46E5] font-semibold'
                      : 'text-zinc-500 hover:text-[#09090B]'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
            <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#09090B]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Zero-Leakage Defaults
            </div>
            <ul className="mt-3 space-y-2 text-[12px] text-zinc-500">
              <li>HMAC-SHA256 email &amp; roll hashes.</li>
              <li>AES-256-GCM report snapshots.</li>
              <li>No ID photos ever uploaded.</li>
            </ul>
            <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-1.5 text-[12px] font-semibold text-[#09090B]">
              <Lock className="w-3.5 h-3.5 text-[#635BFF]" />
              IARE / Google SSO verified
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

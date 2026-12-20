import { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  KeyRound,
  CheckCircle2,
  XCircle,
  LogOut,
  Eye,
} from 'lucide-react';
import { usePairly } from '../context/PairlyContext';

export function AdminPage() {
  const { reports, resolveReport, shoutouts } = usePairly();
  const [passcode, setPasscode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');
  const [decryptedId, setDecryptedId] = useState<string | null>(null);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim().toLowerCase() === 'iare-admin') {
      setUnlocked(true);
      setError('');
    } else {
      setError('Invalid passcode. Demo passcode: iare-admin');
    }
  };

  // Locked Split Sign-In View (matches Screenshot 6!)
  if (!unlocked) {
    return (
      <div className="mx-auto max-w-[820px] px-4 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Left Dark Vault Info Card */}
          <div className="rounded-3xl bg-[#0A0A0E] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="font-display text-[20px] font-extrabold tracking-tight">
                orbit<span className="text-[#7C72FF]">.</span>
              </div>
              <h1 className="mt-5 font-display text-[26px] font-extrabold leading-tight">
                Moderation &amp; safety console
              </h1>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-zinc-400">
                Dedicated IARE campus review workspace for encrypted chat
                reports and flagged shoutouts — zero personal emails or raw roll
                numbers exposed.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-start gap-3">
                <KeyRound className="w-4.5 h-4.5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[13.5px] font-bold text-white">
                    AES-256-GCM transcript vault
                  </div>
                  <p className="mt-0.5 text-[12px] text-zinc-400 leading-relaxed">
                    Reported chat snapshots decrypt only inside this
                    authenticated session.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-start gap-3">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[13.5px] font-bold text-white">
                    3-strike enforcement
                  </div>
                  <p className="mt-0.5 text-[12px] text-zinc-400 leading-relaxed">
                    Confirmed reports escalate strikes automatically and enforce
                    hashed bans.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right White Passcode Sign-In Card */}
          <form
            onSubmit={handleUnlock}
            className="rounded-3xl border border-zinc-200/90 bg-white p-7 sm:p-8 flex flex-col justify-center shadow-[0_12px_36px_-18px_rgba(0,0,0,0.06)]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#09090B] text-white">
              <Lock className="w-5 h-5" />
            </div>

            <h2 className="mt-5 font-display text-[24px] font-extrabold text-[#09090B]">
              Admin sign in
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-500">
              Enter the admin passcode to access the encrypted moderation vault
              and shoutout reports.
            </p>

            <label className="block mt-6">
              <span className="text-[12.5px] font-semibold text-zinc-700">
                Admin passcode
              </span>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode..."
                className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-[#F8F9FB] px-4 py-3 text-[14px] text-[#09090B] placeholder:text-zinc-400 focus:border-[#635BFF] focus:bg-white focus:outline-none"
              />
            </label>

            {error && (
              <p className="mt-2 text-[12.5px] font-medium text-rose-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 w-full rounded-full bg-[#09090B] hover:bg-zinc-800 px-5 py-3 text-[13.5px] font-semibold text-white transition cursor-pointer"
            >
              Unlock Console
            </button>

            <p className="mt-4 text-center font-mono text-[11px] text-zinc-400">
              Preview passcode: <span className="text-zinc-600">iare-admin</span>
            </p>
          </form>
        </div>
      </div>
    );
  }

  // Unlocked Moderation Vault
  const flaggedShoutouts = shoutouts.filter((s) => s.flagged);

  return (
    <div className="mx-auto max-w-[960px] px-4 py-10 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
            Authenticated Vault Session · Zero Raw PII Exposed
          </div>
          <h1 className="mt-1 font-display text-[28px] font-extrabold text-[#09090B]">
            IARE Moderation Console
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setUnlocked(false);
            setPasscode('');
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-4 py-2 text-[12.5px] font-semibold text-zinc-700 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" /> Lock Vault
        </button>
      </div>

      {/* Encrypted Chat Reports */}
      <div className="mt-7 space-y-4">
        <h2 className="font-display text-[17px] font-bold text-[#09090B]">
          Encrypted Chat Reports ({reports.length})
        </h2>

        {reports.map((rpt) => {
          const showDecrypted = decryptedId === rpt.id;
          return (
            <div
              key={rpt.id}
              className="rounded-2xl border border-zinc-200/90 bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[12px] font-bold text-[#4F46E5]">
                      {rpt.id}
                    </span>
                    <span className="text-[13.5px] font-bold text-[#09090B]">
                      {rpt.reportedAlias}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        rpt.status === 'confirmed'
                          ? 'bg-rose-100 text-rose-700'
                          : rpt.status === 'dismissed'
                          ? 'bg-zinc-100 text-zinc-500'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {rpt.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-zinc-600">{rpt.reason}</p>
                  <div className="mt-1 font-mono text-[11px] text-zinc-400">
                    Reporter: {rpt.reporterAlias} · {rpt.createdAt} ·{' '}
                    {rpt.encryptedHash}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDecryptedId(showDecrypted ? null : rpt.id)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-[#F8F9FB] hover:bg-zinc-100 px-3.5 py-1.5 text-[12px] font-semibold text-[#09090B] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {showDecrypted ? 'Hide Snapshot' : 'Decrypt 30-Msg Vault'}
                  </button>
                  {rpt.status === 'pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => resolveReport(rpt.id, 'confirmed')}
                        className="inline-flex items-center gap-1 rounded-full bg-rose-600 hover:bg-rose-700 px-3.5 py-1.5 text-[12px] font-semibold text-white cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirm (+Strike {rpt.strikesAfter})
                      </button>
                      <button
                        type="button"
                        onClick={() => resolveReport(rpt.id, 'dismissed')}
                        className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-3.5 py-1.5 text-[12px] font-semibold text-zinc-600 cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Dismiss
                      </button>
                    </>
                  )}
                </div>
              </div>

              {showDecrypted && (
                <div className="mt-4 rounded-xl border border-zinc-200 bg-[#F8F9FB] p-4 space-y-2">
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-zinc-400">
                    Decrypted Snapshot (Session-only · Auto-purges 30d after resolution)
                  </div>
                  {rpt.decryptedSnapshot.map((line, i) => (
                    <div key={i} className="text-[12.5px] flex gap-2">
                      <span className="font-mono text-zinc-400 shrink-0">
                        {line.time}
                      </span>
                      <span className="font-semibold text-[#09090B] shrink-0">
                        {line.sender}:
                      </span>
                      <span className="text-zinc-600">{line.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Flagged Shoutouts */}
      <div className="mt-9">
        <h2 className="font-display text-[17px] font-bold text-[#09090B]">
          Flagged Shoutouts ({flaggedShoutouts.length})
        </h2>
        {flaggedShoutouts.length === 0 ? (
          <p className="mt-2 text-[13.5px] text-zinc-500">
            No shoutouts currently flagged.
          </p>
        ) : (
          <div className="mt-3 space-y-2.5">
            {flaggedShoutouts.map((s) => (
              <div
                key={s.id}
                className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 text-[13.5px]"
              >
                <div className="font-semibold text-[#09090B]">
                  {s.alias} · {s.category}
                </div>
                <p className="mt-1 text-zinc-600">{s.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

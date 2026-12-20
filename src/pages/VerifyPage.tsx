import { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { usePairly } from '../context/PairlyContext';
import { generateAlias, IARE_DEPARTMENTS } from '../data/iareData';

export function VerifyPage() {
  const { user, verifyUser, navigate } = usePairly();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Non-binary'>('Male');
  const [matchPreference, setMatchPreference] = useState<
    'Opposite Gender' | 'Same Gender' | 'Any Gender'
  >('Any Gender');
  const [department, setDepartment] = useState('CSE');
  const [alias, setAlias] = useState(user.alias || generateAlias());
  const [error, setError] = useState('');

  const handleStep1 = (quickDemo = false) => {
    const targetEmail = quickDemo
      ? '22951a0542@iare.ac.in'
      : email.trim().toLowerCase();
    if (!targetEmail || !targetEmail.includes('@')) {
      setError('Enter a valid @iare.ac.in or verified Google email.');
      return;
    }
    setEmail(targetEmail);
    setError('');
    setStep(2);
  };

  const handleFinish = () => {
    verifyUser({
      email,
      gender,
      matchPreference,
      department,
      alias,
    });
    navigate('/interests');
  };

  if (user.verified) {
    return (
      <div className="mx-auto max-w-[520px] px-4 py-16">
        <div className="rounded-3xl border border-zinc-200/90 bg-white p-8 text-center shadow-[0_12px_40px_-18px_rgba(0,0,0,0.08)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h1 className="mt-4 font-display text-[24px] font-extrabold text-[#09090B]">
            Campus status verified
          </h1>
          <p className="mt-2 text-[14px] text-zinc-500">
            Active alias: <strong className="text-[#09090B]">{user.alias}</strong>
          </p>
          <div className="mt-3 rounded-xl bg-[#F8F9FB] border border-zinc-200/80 px-3 py-2 font-mono text-[11px] text-zinc-500 truncate">
            Hash: {user.emailHash}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/interests')}
              className="pairly-btn-primary rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
            >
              Edit 108-Tag Graph
            </button>
            <button
              type="button"
              onClick={() => navigate('/lobby')}
              className="rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-5 py-2.5 text-[13.5px] font-semibold text-[#09090B] cursor-pointer"
            >
              Open Lobby
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[520px] px-4 py-14 sm:py-20">
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-7 sm:p-9 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.08)]">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF0FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#4F46E5]">
          <ShieldCheck className="w-3.5 h-3.5" />
          Step {step} of 2 · {step === 1 ? 'IARE / Google Sign-In' : 'Anonymous Vault'}
        </div>

        {step === 1 ? (
          <>
            <h1 className="mt-4 font-display text-[26px] font-extrabold tracking-tight text-[#09090B]">
              Verify your IARE campus status
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-zinc-500">
              Sign in with your <code className="font-mono text-[#4F46E5]">@iare.ac.in</code>{' '}
              or verified Google account. Zero institutional Workspace leakage —
              your email is HMAC-SHA256 hashed immediately.
            </p>

            <div className="mt-6 space-y-3">
              <label className="block">
                <span className="text-[12.5px] font-semibold text-zinc-700">
                  IARE or Verified Google Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleStep1(false)}
                  placeholder="22951a05xx@iare.ac.in or name@gmail.com"
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-[#F8F9FB] px-4 py-3 text-[14px] text-[#09090B] placeholder:text-zinc-400 focus:border-[#635BFF] focus:bg-white focus:outline-none"
                />
              </label>

              {error && (
                <p className="text-[12.5px] font-medium text-rose-600">{error}</p>
              )}

              <button
                type="button"
                onClick={() => handleStep1(false)}
                className="pairly-btn-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold text-white cursor-pointer"
              >
                Continue with Google / IARE
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleStep1(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-5 py-2.5 text-[13px] font-semibold text-zinc-700 cursor-pointer"
              >
                Instant IARE Student Demo Preview
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-100 flex items-center justify-center gap-2 font-mono text-[11.5px] text-zinc-400">
              <Lock className="w-3.5 h-3.5" />
              Emails hashed · never shared in chat
            </div>
          </>
        ) : (
          <>
            <h1 className="mt-4 font-display text-[24px] font-extrabold tracking-tight text-[#09090B]">
              Set your anonymous match rules
            </h1>
            <p className="mt-1.5 text-[13.5px] text-zinc-500">
              Your department is hidden by default and onboarding gender stays
              locked for 30 days to guarantee fair mutual routing.
            </p>

            <div className="mt-6 space-y-4">
              {/* Rotating Alias */}
              <div className="rounded-2xl border border-zinc-200/80 bg-[#F8F9FB] p-4 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-zinc-400">
                    Your Rotating Campus Alias
                  </div>
                  <div className="font-display text-[17px] font-bold text-[#09090B] mt-0.5">
                    {alias}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAlias(generateAlias())}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-3 py-1.5 text-[12px] font-semibold text-zinc-700 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reroll
                </button>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-[12.5px] font-semibold text-zinc-700 mb-1.5">
                  Your Gender (30-day lock)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Male', 'Female', 'Non-binary'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`rounded-xl border py-2.5 text-[13px] font-semibold transition cursor-pointer ${
                        gender === g
                          ? 'border-[#635BFF] bg-[#EEF0FF] text-[#4F46E5]'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Match Preference */}
              <div>
                <label className="block text-[12.5px] font-semibold text-zinc-700 mb-1.5">
                  Mutual Match Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    ['Any Gender', 'Opposite Gender', 'Same Gender'] as const
                  ).map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => setMatchPreference(pref)}
                      className={`rounded-xl border py-2.5 px-2 text-[12px] font-semibold transition cursor-pointer ${
                        matchPreference === pref
                          ? 'border-[#635BFF] bg-[#EEF0FF] text-[#4F46E5]'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hidden Department */}
              <div>
                <label className="block text-[12.5px] font-semibold text-zinc-700 mb-1.5">
                  IARE Department (hidden in chat by default)
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-[#F8F9FB] px-3.5 py-2.5 text-[13.5px] font-medium text-[#09090B] focus:border-[#635BFF] focus:bg-white focus:outline-none"
                >
                  {IARE_DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleFinish}
                className="pairly-btn-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold text-white cursor-pointer mt-2"
              >
                Unlock Vibe Graph &amp; Lobby
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

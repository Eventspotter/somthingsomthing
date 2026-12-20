import { Download } from 'lucide-react';
import { usePairly } from '../context/PairlyContext';

export function VibeCardGenerator() {
  const { user } = usePairly();

  const topTags =
    user.boostedTags.length > 0
      ? user.boostedTags
      : user.selectedTags.slice(0, 3);

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Outer periwinkle-violet gradient background
    const grad = ctx.createLinearGradient(0, 0, 1080, 1920);
    grad.addColorStop(0, '#4F5BFF');
    grad.addColorStop(0.5, '#7668FF');
    grad.addColorStop(1, '#9B8CFF');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    // Inner white rounded card
    const pad = 76;
    const x = pad;
    const y = 110;
    const w = 1080 - pad * 2;
    const h = 1920 - 220;
    const r = 56;

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();

    // Brand
    ctx.fillStyle = '#09090B';
    ctx.font = '700 72px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('orbit.', x + 76, y + 150);

    ctx.fillStyle = '#635BFF';
    ctx.font = '500 34px "DM Sans", sans-serif';
    ctx.fillText('Vibes before faces · IARE Campus', x + 76, y + 206);

    // Alias section
    ctx.fillStyle = '#71717A';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText('CAMPUS ALIAS', x + 76, y + 400);

    ctx.fillStyle = '#09090B';
    ctx.font = '700 60px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(user.alias, x + 76, y + 480);

    // Top Campus Vibes box
    ctx.fillStyle = '#71717A';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText('TOP CAMPUS VIBES', x + 76, y + 640);

    ctx.fillStyle = '#F8F9FB';
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x + 76, y + 676, w - 152, 340, 32);
    ctx.fill();
    ctx.stroke();

    if (topTags.length > 0) {
      topTags.forEach((tag, idx) => {
        ctx.fillStyle = '#EEF0FF';
        ctx.beginPath();
        ctx.roundRect(x + 112, y + 720 + idx * 92, w - 224, 68, 20);
        ctx.fill();
        ctx.fillStyle = '#4F46E5';
        ctx.font = '600 32px "DM Sans", sans-serif';
        ctx.fillText(`★  ${tag}  (2.0× boosted)`, x + 144, y + 765 + idx * 92);
      });
    } else {
      ctx.fillStyle = '#09090B';
      ctx.font = '600 34px "DM Sans", sans-serif';
      ctx.fillText('Verify & pick 5+ interests', x + 116, y + 810);
      ctx.fillStyle = '#71717A';
      ctx.font = '400 28px "DM Sans", sans-serif';
      ctx.fillText('Your top boosted IARE tags appear here.', x + 116, y + 868);
    }

    // Footer
    ctx.fillStyle = '#71717A';
    ctx.font = '500 26px "JetBrains Mono", monospace';
    ctx.fillText('Verified IARE · Drop Hours 21:00–00:30 · orbit.', x + 76, y + h - 84);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `orbit-iare-${user.alias.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    a.click();
  };

  return (
    <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-[0_8px_30px_-14px_rgba(0,0,0,0.06)]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-[17px] font-bold text-[#09090B]">
            Campus Vibe Card
          </h3>
          <p className="text-[12.5px] text-zinc-500 mt-1 leading-relaxed">
            Download a shareable card featuring your alias and top boosted vibes.
          </p>
        </div>
        <span className="font-mono text-[11px] font-medium text-zinc-400 shrink-0 mt-1">
          9:16 PNG
        </span>
      </div>

      {/* 9:16 Card Mockup */}
      <div className="mt-5 mx-auto max-w-[235px] rounded-[26px] pairly-gradient-frame p-3 shadow-[0_20px_40px_-18px_rgba(99,91,255,0.55)]">
        <div className="rounded-[18px] bg-white p-4 min-h-[345px] flex flex-col justify-between">
          <div>
            <div className="font-display text-[18px] font-extrabold text-[#09090B] tracking-tight">
              orbit<span className="text-[#635BFF]">.</span>
            </div>
            <div className="text-[11px] font-medium text-[#635BFF] mt-0.5">
              Vibes before faces.
            </div>

            <div className="mt-6">
              <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                CAMPUS ALIAS
              </div>
              <div className="font-display text-[15px] font-bold text-[#09090B] mt-1">
                {user.alias}
              </div>
            </div>

            <div className="mt-5">
              <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                TOP CAMPUS VIBES
              </div>
              <div className="mt-2 rounded-xl border border-zinc-100 bg-[#F8F9FB] p-2.5">
                {topTags.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {topTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md bg-[#EEF0FF] px-2 py-0.5 text-[10.5px] font-semibold text-[#4F46E5]"
                      >
                        ★ {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <>
                    <div className="text-[11px] font-semibold text-[#09090B]">
                      Verify &amp; pick 5+ interests
                    </div>
                    <div className="text-[10px] text-zinc-400 mt-0.5">
                      Your top boosted tags appear here.
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 font-mono text-[9px] text-zinc-400">
            Verified IARE · orbit.
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDownloadPng}
        className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#09090B] hover:bg-zinc-800 px-5 py-3 text-[13px] font-semibold text-white transition cursor-pointer"
      >
        <Download className="w-4 h-4" />
        Download 9:16 Story PNG
      </button>
    </div>
  );
}

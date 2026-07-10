import Reveal from '@/components/Reveal';

const badges = [
  { platform: 'Clutch', rating: '4.9', reviews: '200+', star: '★' },
  { platform: 'GoodFirms', rating: '5.0', reviews: '150+', star: '★' },
  { platform: 'Upwork', rating: 'Top Rated', reviews: 'Agency', star: '✓' },
];

export default function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {badges.map((b) => (
        <Reveal key={b.platform}>
          <div className="flex items-center gap-3 rounded-xl border border-brand-line bg-white px-4 py-3 shadow-card">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-ink/40">{b.platform}</p>
              <div className="flex items-center gap-1">
                <span className="text-amber-400 text-sm">{b.star}</span>
                <span className="text-sm font-bold text-brand-black">{b.rating}</span>
                <span className="text-xs text-brand-ink/50">({b.reviews})</span>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

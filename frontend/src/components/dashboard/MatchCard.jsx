export function MatchCard({ match }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-card">
      <img src={match.photo_url} alt={match.event_name} className="h-56 w-full object-cover" loading="lazy" />
      <div className="space-y-1 p-4">
        <h3 className="font-semibold text-slate-800">{match.event_name}</h3>
        <p className="text-sm text-slate-500">{match.organization_name}</p>
        <p className="text-sm text-slate-500">{new Date(match.event_date).toLocaleDateString()}</p>
        <p className="text-sm font-medium text-brand-700">Confidence: {match.confidencePercent}%</p>
      </div>
    </article>
  );
}

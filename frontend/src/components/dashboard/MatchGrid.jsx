import { MatchCard } from './MatchCard';

export function MatchGrid({ matches }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map((match) => <MatchCard key={match.face_id} match={match} />)}
    </section>
  );
}

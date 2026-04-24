import { EmptyState } from '../components/common/EmptyState';
import { Spinner } from '../components/common/Spinner';
import { MatchGrid } from '../components/dashboard/MatchGrid';
import { useMatches } from '../hooks/useMatches';

export default function DashboardPage() {
  const { matches, loading, error, page, setPage } = useMatches();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Your Matched Photos</h1>
        <div className="space-x-2">
          <button onClick={() => setPage(Math.max(1, page - 1))} className="rounded border px-3 py-1">Prev</button>
          <button onClick={() => setPage(page + 1)} className="rounded border px-3 py-1">Next</button>
        </div>
      </header>

      {loading && <Spinner />}
      {error && <p className="rounded bg-red-100 p-3 text-red-700">{error}</p>}
      {!loading && !error && matches.length === 0 && (
        <EmptyState
          title="No matches yet"
          description="We couldn't find photos above your similarity threshold yet."
        />
      )}
      {!loading && !error && matches.length > 0 && <MatchGrid matches={matches} />}
    </main>
  );
}

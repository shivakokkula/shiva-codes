import { useEffect, useState } from 'react';
import { fetchMatches } from '../services/matches.service';

export function useMatches(initialThreshold = 0.6) {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [threshold, setThreshold] = useState(initialThreshold);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchMatches({ page, threshold });
        setMatches(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load matches');
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [page, threshold]);

  return { matches, loading, error, page, setPage, threshold, setThreshold };
}

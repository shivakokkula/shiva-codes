import { api } from './api-client';

export async function fetchMatches({ page = 1, limit = 24, threshold = 0.6 }) {
  const { data } = await api.get('/matches', { params: { page, limit, threshold } });
  return data;
}

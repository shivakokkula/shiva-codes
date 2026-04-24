import { getUserMatches } from './matches.service.js';

export async function listMatches(req, res, next) {
  try {
    const limit = Math.min(Number(req.query.limit || 24), 100);
    const page = Math.max(Number(req.query.page || 1), 1);
    const threshold = Number(req.query.threshold || 0.6);
    const offset = (page - 1) * limit;

    const data = await getUserMatches({
      userId: req.user.sub,
      limit,
      offset,
      threshold
    });

    return res.status(200).json({ page, limit, threshold, count: data.length, data });
  } catch (error) {
    return next(error);
  }
}

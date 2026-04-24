import { query } from '../../config/db.js';

export async function getUserMatches({ userId, limit = 24, offset = 0, threshold = 0.6 }) {
  const sql = `
    SELECT
      pfv.id AS face_id,
      ep.id AS photo_id,
      ep.photo_url,
      ep.event_name,
      ep.event_date,
      o.id AS organization_id,
      o.name AS organization_name,
      1 - (pfv.embedding <=> ufv.embedding) AS similarity,
      pfv.bbox_x,
      pfv.bbox_y,
      pfv.bbox_width,
      pfv.bbox_height
    FROM user_face_vectors ufv
    JOIN photo_face_vectors pfv ON true
    JOIN event_photos ep ON ep.id = pfv.photo_id
    JOIN organizations o ON o.id = ep.organization_id
    WHERE ufv.user_id = $1
      AND (1 - (pfv.embedding <=> ufv.embedding)) >= $2
    ORDER BY similarity DESC
    LIMIT $3 OFFSET $4
  `;

  const result = await query(sql, [userId, threshold, limit, offset]);

  return result.rows.map((row) => ({
    ...row,
    confidencePercent: Number((Number(row.similarity) * 100).toFixed(2))
  }));
}

import bcrypt from 'bcrypt';
import crypto from 'node:crypto';
import { query } from '../../config/db.js';
import { env } from '../../config/env.js';
import { AppError } from '../../utils/errors.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../services/token.service.js';

export async function registerUser({ email, password, fullName }) {
  const passwordHash = await bcrypt.hash(password, env.bcryptRounds);

  const result = await query(
    `INSERT INTO users (email, password_hash, full_name)
     VALUES ($1, $2, $3)
     RETURNING id, email, full_name, role`,
    [email, passwordHash, fullName]
  );

  return result.rows[0];
}

export async function loginUser({ email, password }) {
  const result = await query(
    `SELECT id, email, full_name, role, organization_id, password_hash FROM users WHERE email = $1`,
    [email]
  );

  const user = result.rows[0];
  if (!user) throw new AppError('Invalid credentials', 401);

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new AppError('Invalid credentials', 401);

  const payload = { sub: user.id, email: user.email, role: user.role, organizationId: user.organization_id };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');

  await query(
    `INSERT INTO auth_refresh_tokens (user_id, token_hash, expires_at)
     VALUES ($1, $2, NOW() + INTERVAL '30 days')`,
    [user.id, tokenHash]
  );

  return { accessToken, refreshToken, user: { id: user.id, email: user.email, fullName: user.full_name, role: user.role, organizationId: user.organization_id } };
}

export async function rotateRefreshToken(refreshToken) {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new AppError('Invalid refresh token', 401);
  }

  const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
  const lookup = await query(
    `SELECT id, user_id FROM auth_refresh_tokens
     WHERE token_hash = $1 AND revoked_at IS NULL AND expires_at > NOW()`,
    [tokenHash]
  );

  const found = lookup.rows[0];
  if (!found) throw new AppError('Refresh token revoked or expired', 401);

  await query(`UPDATE auth_refresh_tokens SET revoked_at = NOW() WHERE id = $1`, [found.id]);

  const newPayload = { sub: payload.sub, email: payload.email, role: payload.role, organizationId: payload.organizationId };
  const accessToken = signAccessToken(newPayload);
  const newRefreshToken = signRefreshToken(newPayload);
  const newHash = crypto.createHash('sha256').update(newRefreshToken).digest('hex');

  await query(
    `INSERT INTO auth_refresh_tokens (user_id, token_hash, expires_at)
     VALUES ($1, $2, NOW() + INTERVAL '30 days')`,
    [found.user_id, newHash]
  );

  return { accessToken, refreshToken: newRefreshToken };
}

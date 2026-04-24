-- Facial Recognition SaaS schema (PostgreSQL + pgvector)
-- Run with: psql -f backend/db/init.sql

CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS citext;

-- Organizations that upload and manage event photos
CREATE TABLE IF NOT EXISTS organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(160) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE,
  contact_email CITEXT NOT NULL UNIQUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- End users who sign in to find their photos
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NULL REFERENCES organizations(id) ON DELETE SET NULL,
  email CITEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(140) NOT NULL,
  role VARCHAR(40) NOT NULL DEFAULT 'attendee' CHECK (role IN ('attendee', 'org_admin', 'super_admin')),
  is_email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Stores one canonical selfie vector per user profile
CREATE TABLE IF NOT EXISTS user_face_vectors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  model_name VARCHAR(100) NOT NULL DEFAULT 'Facenet512',
  embedding VECTOR(512) NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Event photos uploaded by organizations
CREATE TABLE IF NOT EXISTS event_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  uploaded_by UUID NULL REFERENCES users(id) ON DELETE SET NULL,
  storage_key TEXT NOT NULL UNIQUE,
  photo_url TEXT NOT NULL,
  event_name VARCHAR(180) NOT NULL,
  event_date DATE NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  processing_status VARCHAR(30) NOT NULL DEFAULT 'queued' CHECK (
    processing_status IN ('queued', 'processing', 'processed', 'failed')
  ),
  faces_detected INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Face-level vectors extracted from each event photo (1..n faces per photo)
CREATE TABLE IF NOT EXISTS photo_face_vectors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_id UUID NOT NULL REFERENCES event_photos(id) ON DELETE CASCADE,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  model_name VARCHAR(100) NOT NULL DEFAULT 'Facenet512',
  embedding VECTOR(512) NOT NULL,
  bbox_x INT NOT NULL,
  bbox_y INT NOT NULL,
  bbox_width INT NOT NULL,
  bbox_height INT NOT NULL,
  confidence REAL NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Refresh tokens for secure JWT rotation
CREATE TABLE IF NOT EXISTS auth_refresh_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, token_hash)
);

-- Generic updated_at helper trigger
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_orgs_updated_at ON organizations;
CREATE TRIGGER trg_orgs_updated_at
BEFORE UPDATE ON organizations
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_users_updated_at ON users;
CREATE TRIGGER trg_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_user_face_vectors_updated_at ON user_face_vectors;
CREATE TRIGGER trg_user_face_vectors_updated_at
BEFORE UPDATE ON user_face_vectors
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_event_photos_updated_at ON event_photos;
CREATE TRIGGER trg_event_photos_updated_at
BEFORE UPDATE ON event_photos
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Operational indexes
CREATE INDEX IF NOT EXISTS idx_users_org_id ON users(organization_id);
CREATE INDEX IF NOT EXISTS idx_event_photos_org_event_date ON event_photos(organization_id, event_date DESC);
CREATE INDEX IF NOT EXISTS idx_event_photos_status ON event_photos(processing_status);
CREATE INDEX IF NOT EXISTS idx_photo_face_vectors_photo_id ON photo_face_vectors(photo_id);
CREATE INDEX IF NOT EXISTS idx_photo_face_vectors_org_id ON photo_face_vectors(organization_id);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user_expires ON auth_refresh_tokens(user_id, expires_at DESC);

-- Vector indexes (cosine distance). HNSW is preferred for speed/recall balance at scale.
CREATE INDEX IF NOT EXISTS idx_user_face_vectors_embedding_hnsw
  ON user_face_vectors USING hnsw (embedding vector_cosine_ops);

CREATE INDEX IF NOT EXISTS idx_photo_face_vectors_embedding_hnsw
  ON photo_face_vectors USING hnsw (embedding vector_cosine_ops);

-- Optional IVFFlat indexes if you prefer lower build cost over recall:
-- CREATE INDEX IF NOT EXISTS idx_user_face_vectors_embedding_ivfflat
--   ON user_face_vectors USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
--
-- CREATE INDEX IF NOT EXISTS idx_photo_face_vectors_embedding_ivfflat
--   ON photo_face_vectors USING ivfflat (embedding vector_cosine_ops) WITH (lists = 1000);

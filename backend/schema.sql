-- Settings table
CREATE TABLE IF NOT EXISTS settings (
  id SERIAL PRIMARY KEY,
  interval_minutes INTEGER NOT NULL DEFAULT 45,
  squat_count INTEGER NOT NULL DEFAULT 10,
  sound_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  notification_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Squat logs table
CREATE TABLE IF NOT EXISTS squat_logs (
  id SERIAL PRIMARY KEY,
  completed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  squat_count INTEGER NOT NULL
);

-- Insert default settings
INSERT INTO settings (interval_minutes, squat_count, sound_enabled, notification_enabled)
VALUES (45, 10, TRUE, TRUE)
ON CONFLICT DO NOTHING;

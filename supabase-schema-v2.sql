-- =====================================================
-- ZEN60 - SUPABASE DATABASE SCHEMA V2
-- Enhanced Gamification + Audio System
-- =====================================================

-- Execute this AFTER the base schema (supabase-schema.sql)
-- Or use this as a migration script

-- =====================================================
-- 1. NEW ENUMS
-- =====================================================

CREATE TYPE achievement_category AS ENUM (
  'streak',
  'total_pauses',
  'consistency',
  'variety',
  'premium',
  'social'
);

CREATE TYPE challenge_type AS ENUM (
  'daily',
  'weekly',
  'monthly',
  'special'
);

CREATE TYPE challenge_status AS ENUM (
  'active',
  'completed',
  'expired',
  'failed'
);

-- =====================================================
-- 2. ENHANCED USER STATS TABLE
-- =====================================================

-- Add new columns to existing user_stats
ALTER TABLE user_stats
ADD COLUMN IF NOT EXISTS level INTEGER DEFAULT 1,
ADD COLUMN IF NOT EXISTS xp INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS xp_to_next_level INTEGER DEFAULT 100,
ADD COLUMN IF NOT EXISTS favorite_time_of_day TEXT,
ADD COLUMN IF NOT EXISTS most_used_emotion emotion_type,
ADD COLUMN IF NOT EXISTS most_used_category pause_category,
ADD COLUMN IF NOT EXISTS total_minutes_this_week INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS total_minutes_this_month INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS perfect_days INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS achievements_unlocked INTEGER DEFAULT 0;

-- =====================================================
-- 3. ACHIEVEMENTS SYSTEM
-- =====================================================

-- Achievements catalog (what achievements exist)
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category achievement_category NOT NULL,
  icon TEXT NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 50,
  requirement_value INTEGER,
  requirement_description TEXT,
  is_hidden BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User achievements (what user has unlocked)
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- =====================================================
-- 4. CHALLENGES SYSTEM
-- =====================================================

-- Challenges catalog
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  type challenge_type NOT NULL,
  target_value INTEGER NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 100,
  is_premium BOOLEAN DEFAULT false,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User challenge progress
CREATE TABLE user_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  current_progress INTEGER DEFAULT 0,
  target_value INTEGER NOT NULL,
  status challenge_status DEFAULT 'active',
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, challenge_id)
);

-- =====================================================
-- 5. MOOD/EMOTION HISTORY
-- =====================================================

CREATE TABLE mood_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  emotion_before emotion_type NOT NULL,
  emotion_after emotion_type,
  feedback feedback_type,
  notes TEXT,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 6. AUDIO LIBRARY (Enhanced)
-- =====================================================

-- Update existing pauses table with audio metadata
ALTER TABLE pauses
ADD COLUMN IF NOT EXISTS background_music_url TEXT,
ADD COLUMN IF NOT EXISTS voice_guide_url TEXT,
ADD COLUMN IF NOT EXISTS audio_duration INTEGER DEFAULT 60,
ADD COLUMN IF NOT EXISTS audio_size_kb INTEGER,
ADD COLUMN IF NOT EXISTS has_offline_version BOOLEAN DEFAULT false;

-- Audio files metadata (for Supabase Storage)
CREATE TABLE audio_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pause_id UUID REFERENCES pauses(id) ON DELETE CASCADE,
  file_type TEXT NOT NULL, -- 'voice_guide', 'background_music', 'ambient_sound'
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  file_size_kb INTEGER,
  duration_seconds INTEGER,
  mime_type TEXT DEFAULT 'audio/mpeg',
  is_premium BOOLEAN DEFAULT false,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- User downloaded audio cache (for offline PWA)
CREATE TABLE user_audio_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  audio_file_id UUID NOT NULL REFERENCES audio_files(id) ON DELETE CASCADE,
  cached_at TIMESTAMPTZ DEFAULT NOW(),
  last_accessed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, audio_file_id)
);

-- =====================================================
-- 7. INDEXES
-- =====================================================

CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);
CREATE INDEX idx_user_achievements_achievement_id ON user_achievements(achievement_id);
CREATE INDEX idx_user_challenges_user_id ON user_challenges(user_id);
CREATE INDEX idx_user_challenges_status ON user_challenges(status);
CREATE INDEX idx_mood_history_user_id ON mood_history(user_id);
CREATE INDEX idx_mood_history_recorded_at ON mood_history(recorded_at DESC);
CREATE INDEX idx_audio_files_pause_id ON audio_files(pause_id);
CREATE INDEX idx_user_audio_cache_user_id ON user_audio_cache(user_id);

-- =====================================================
-- 8. ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE mood_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE audio_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_audio_cache ENABLE ROW LEVEL SECURITY;

-- Achievements policies
CREATE POLICY "Anyone can view achievements"
  ON achievements FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can view own achievements"
  ON user_achievements FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements"
  ON user_achievements FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Challenges policies
CREATE POLICY "Anyone can view active challenges"
  ON challenges FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE POLICY "Users can view own challenges"
  ON user_challenges FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own challenges"
  ON user_challenges FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own challenges"
  ON user_challenges FOR UPDATE
  USING (auth.uid() = user_id);

-- Mood history policies
CREATE POLICY "Users can view own mood history"
  ON mood_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own mood history"
  ON mood_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Audio files policies
CREATE POLICY "Anyone can view audio files"
  ON audio_files FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can view own audio cache"
  ON user_audio_cache FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own audio cache"
  ON user_audio_cache FOR ALL
  USING (auth.uid() = user_id);

-- =====================================================
-- 9. FUNCTIONS - XP AND LEVELING
-- =====================================================

-- Function to calculate XP needed for next level
CREATE OR REPLACE FUNCTION calculate_xp_for_level(current_level INTEGER)
RETURNS INTEGER AS $$
BEGIN
  -- Formula: 100 * level * 1.5 (exponential growth)
  RETURN FLOOR(100 * current_level * 1.5);
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Function to add XP and check for level up
CREATE OR REPLACE FUNCTION add_xp_to_user(p_user_id UUID, xp_amount INTEGER)
RETURNS TABLE(new_level INTEGER, leveled_up BOOLEAN) AS $$
DECLARE
  current_xp INTEGER;
  current_level INTEGER;
  xp_needed INTEGER;
  new_xp INTEGER;
  new_level_value INTEGER;
  did_level_up BOOLEAN := false;
BEGIN
  -- Get current stats
  SELECT xp, level, xp_to_next_level INTO current_xp, current_level, xp_needed
  FROM user_stats WHERE user_id = p_user_id;
  
  new_xp := current_xp + xp_amount;
  new_level_value := current_level;
  
  -- Check for level up
  WHILE new_xp >= xp_needed LOOP
    new_xp := new_xp - xp_needed;
    new_level_value := new_level_value + 1;
    xp_needed := calculate_xp_for_level(new_level_value);
    did_level_up := true;
  END LOOP;
  
  -- Update user stats
  UPDATE user_stats
  SET 
    xp = new_xp,
    level = new_level_value,
    xp_to_next_level = xp_needed,
    updated_at = NOW()
  WHERE user_id = p_user_id;
  
  RETURN QUERY SELECT new_level_value, did_level_up;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 10. FUNCTIONS - ACHIEVEMENTS
-- =====================================================

-- Function to check and unlock achievements
CREATE OR REPLACE FUNCTION check_and_unlock_achievements(p_user_id UUID)
RETURNS void AS $$
DECLARE
  stats RECORD;
  achievement RECORD;
BEGIN
  -- Get user stats
  SELECT * INTO stats FROM user_stats WHERE user_id = p_user_id;
  
  -- Check each achievement
  FOR achievement IN SELECT * FROM achievements WHERE id NOT IN (
    SELECT achievement_id FROM user_achievements WHERE user_id = p_user_id
  ) LOOP
    
    -- First Pause
    IF achievement.code = 'FIRST_PAUSE' AND stats.total_pauses >= 1 THEN
      INSERT INTO user_achievements (user_id, achievement_id) VALUES (p_user_id, achievement.id);
      PERFORM add_xp_to_user(p_user_id, achievement.xp_reward);
    END IF;
    
    -- 7-Day Streak
    IF achievement.code = 'STREAK_7' AND stats.current_streak >= 7 THEN
      INSERT INTO user_achievements (user_id, achievement_id) VALUES (p_user_id, achievement.id);
      PERFORM add_xp_to_user(p_user_id, achievement.xp_reward);
    END IF;
    
    -- 30-Day Streak
    IF achievement.code = 'STREAK_30' AND stats.current_streak >= 30 THEN
      INSERT INTO user_achievements (user_id, achievement_id) VALUES (p_user_id, achievement.id);
      PERFORM add_xp_to_user(p_user_id, achievement.xp_reward);
    END IF;
    
    -- 100 Pauses
    IF achievement.code = 'PAUSES_100' AND stats.total_pauses >= 100 THEN
      INSERT INTO user_achievements (user_id, achievement_id) VALUES (p_user_id, achievement.id);
      PERFORM add_xp_to_user(p_user_id, achievement.xp_reward);
    END IF;
    
    -- 1000 Minutes
    IF achievement.code = 'MINUTES_1000' AND stats.total_minutes >= 1000 THEN
      INSERT INTO user_achievements (user_id, achievement_id) VALUES (p_user_id, achievement.id);
      PERFORM add_xp_to_user(p_user_id, achievement.xp_reward);
    END IF;
    
  END LOOP;
  
  -- Update achievements count
  UPDATE user_stats
  SET achievements_unlocked = (
    SELECT COUNT(*) FROM user_achievements WHERE user_id = p_user_id
  )
  WHERE user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 11. ENHANCED TRIGGERS
-- =====================================================

-- Update trigger for pause completion to include XP, achievements, mood
CREATE OR REPLACE FUNCTION update_stats_on_pause_complete_v2()
RETURNS TRIGGER AS $$
DECLARE
  pause_duration INTEGER;
  last_pause DATE;
  new_streak INTEGER;
  xp_earned INTEGER;
BEGIN
  IF NEW.completed = true AND (OLD.completed = false OR OLD.completed IS NULL) THEN
    -- Get pause duration
    SELECT duration INTO pause_duration FROM pauses WHERE id = NEW.pause_id;
    
    -- Calculate XP (base 10 XP + 1 per minute)
    xp_earned := 10 + (pause_duration / 60);
    
    -- Get last pause date
    SELECT last_pause_date INTO last_pause FROM user_stats WHERE user_id = NEW.user_id;
    
    -- Calculate streak
    IF last_pause IS NULL OR last_pause < CURRENT_DATE - INTERVAL '1 day' THEN
      new_streak := 1;
    ELSIF last_pause = CURRENT_DATE - INTERVAL '1 day' THEN
      new_streak := (SELECT current_streak FROM user_stats WHERE user_id = NEW.user_id) + 1;
    ELSE
      new_streak := (SELECT current_streak FROM user_stats WHERE user_id = NEW.user_id);
    END IF;
    
    -- Update stats
    UPDATE user_stats
    SET 
      total_pauses = total_pauses + 1,
      total_minutes = total_minutes + (pause_duration / 60),
      total_minutes_this_week = total_minutes_this_week + (pause_duration / 60),
      total_minutes_this_month = total_minutes_this_month + (pause_duration / 60),
      current_streak = new_streak,
      longest_streak = GREATEST(longest_streak, new_streak),
      last_pause_date = CURRENT_DATE,
      updated_at = NOW()
    WHERE user_id = NEW.user_id;
    
    -- Add XP
    PERFORM add_xp_to_user(NEW.user_id, xp_earned);
    
    -- Check achievements
    PERFORM check_and_unlock_achievements(NEW.user_id);
    
    -- Record mood history
    IF NEW.feedback_after IS NOT NULL THEN
      INSERT INTO mood_history (user_id, emotion_before, feedback)
      VALUES (NEW.user_id, NEW.emotion_before, NEW.feedback_after);
    END IF;
    
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Replace old trigger
DROP TRIGGER IF EXISTS on_pause_completed ON pause_sessions;
CREATE TRIGGER on_pause_completed
  AFTER UPDATE ON pause_sessions
  FOR EACH ROW
  EXECUTE FUNCTION update_stats_on_pause_complete_v2();

-- =====================================================
-- 12. SEED DATA - ACHIEVEMENTS
-- =====================================================

INSERT INTO achievements (code, title, description, category, icon, xp_reward, requirement_value, requirement_description) VALUES

-- Streak achievements
('FIRST_PAUSE', 'Primeira Paz', 'Complete sua primeira pausa', 'streak', '🌱', 50, 1, 'Complete 1 pausa'),
('STREAK_3', 'Compromisso de 3 dias', 'Mantenha um streak de 3 dias', 'streak', '🔥', 100, 3, 'Streak de 3 dias'),
('STREAK_7', 'Semana Zen', 'Mantenha um streak de 7 dias', 'streak', '⭐', 200, 7, 'Streak de 7 dias'),
('STREAK_30', 'Mestre da Consistência', 'Mantenha um streak de 30 dias', 'streak', '👑', 500, 30, 'Streak de 30 dias'),
('STREAK_100', 'Lenda Zen', 'Mantenha um streak de 100 dias', 'streak', '💎', 1000, 100, 'Streak de 100 dias'),

-- Total pauses achievements
('PAUSES_10', 'Explorador Zen', 'Complete 10 pausas', 'total_pauses', '🧭', 100, 10, 'Complete 10 pausas'),
('PAUSES_50', 'Praticante Dedicado', 'Complete 50 pausas', 'total_pauses', '🎯', 250, 50, 'Complete 50 pausas'),
('PAUSES_100', 'Centenário Zen', 'Complete 100 pausas', 'total_pauses', '💯', 500, 100, 'Complete 100 pausas'),
('PAUSES_500', 'Mestre do Bem-Estar', 'Complete 500 pausas', 'total_pauses', '🏆', 1500, 500, 'Complete 500 pausas'),

-- Minutes achievements
('MINUTES_60', 'Primeira Hora', 'Acumule 60 minutos de paz', 'consistency', '⏰', 100, 60, 'Acumule 60 minutos'),
('MINUTES_1000', 'Mil Minutos Zen', 'Acumule 1000 minutos de paz', 'consistency', '🌟', 500, 1000, 'Acumule 1000 minutos'),

-- Variety achievements
('VARIETY_5', 'Explorador de Emoções', 'Experimente 5 pausas diferentes', 'variety', '🎨', 150, 5, 'Experimente 5 pausas diferentes'),
('ALL_EMOTIONS', 'Mestre Emocional', 'Complete pausas para todas as emoções', 'variety', '🌈', 300, 5, 'Complete todas as emoções'),

-- Special achievements
('EARLY_BIRD', 'Pássaro Matinal', 'Complete 10 pausas antes das 9h', 'consistency', '🌅', 200, 10, '10 pausas antes das 9h'),
('NIGHT_OWL', 'Coruja Noturna', 'Complete 10 pausas após 21h', 'consistency', '🌙', 200, 10, '10 pausas após 21h'),
('PERFECT_WEEK', 'Semana Perfeita', 'Complete pelo menos 1 pausa todos os dias da semana', 'streak', '✨', 300, 7, '7 dias consecutivos'),

-- Premium achievements
('PREMIUM_MEMBER', 'VIP Zen', 'Torne-se membro Premium', 'premium', '👑', 500, 1, 'Seja Premium'),

-- Social achievements (future)
('SHARE_FIRST', 'Embaixador Zen', 'Compartilhe sua primeira pausa', 'social', '📱', 100, 1, 'Compartilhe 1 pausa');

-- =====================================================
-- 13. SEED DATA - CHALLENGES
-- =====================================================

-- Daily challenges
INSERT INTO challenges (title, description, type, target_value, xp_reward, is_premium, is_active) VALUES
('Pausa Matinal', 'Complete uma pausa antes das 12h', 'daily', 1, 50, false, true),
('Dupla Dose de Paz', 'Complete 2 pausas hoje', 'daily', 2, 75, false, true),
('Explorador Diário', 'Experimente uma nova pausa hoje', 'daily', 1, 60, false, true);

-- Weekly challenges
INSERT INTO challenges (title, description, type, target_value, xp_reward, is_premium, is_active) VALUES
('Semana Consistente', 'Complete pelo menos 1 pausa em 5 dias diferentes', 'weekly', 5, 200, false, true),
('Maratona Zen', 'Acumule 30 minutos de pausas esta semana', 'weekly', 30, 250, false, true),
('Variedade Premium', 'Experimente 3 pausas premium esta semana', 'weekly', 3, 300, true, true);

-- Monthly challenges
INSERT INTO challenges (title, description, type, target_value, xp_reward, is_premium, is_active) VALUES
('Mestre do Mês', 'Complete 30 pausas este mês', 'monthly', 30, 500, false, true),
('Hora de Paz', 'Acumule 60 minutos de pausas este mês', 'monthly', 60, 400, false, true),
('Explorador Total', 'Experimente todas as categorias de pausas', 'monthly', 8, 600, false, true);

-- =====================================================
-- 14. HELPER VIEWS - ENHANCED
-- =====================================================

-- View with complete user profile + stats + gamification
CREATE OR REPLACE VIEW user_complete_profile AS
SELECT 
  p.id,
  p.name,
  p.age,
  p.profession,
  p.routine,
  p.main_goal,
  p.is_premium,
  p.created_at,
  pref.favorite_emotions,
  pref.favorite_categories,
  pref.preferred_times,
  pref.completed_onboarding,
  stats.total_pauses,
  stats.total_minutes,
  stats.current_streak,
  stats.longest_streak,
  stats.level,
  stats.xp,
  stats.xp_to_next_level,
  stats.achievements_unlocked,
  stats.perfect_days,
  stats.favorite_time_of_day,
  stats.most_used_emotion,
  stats.most_used_category,
  (SELECT COUNT(*) FROM user_achievements WHERE user_id = p.id) as total_achievements,
  (SELECT COUNT(*) FROM user_challenges WHERE user_id = p.id AND status = 'active') as active_challenges
FROM profiles p
LEFT JOIN user_preferences pref ON p.id = pref.user_id
LEFT JOIN user_stats stats ON p.id = stats.user_id;

-- View for leaderboard (weekly)
CREATE VIEW leaderboard_weekly AS
SELECT 
  p.id,
  p.name,
  s.level,
  s.total_minutes_this_week,
  s.achievements_unlocked,
  RANK() OVER (ORDER BY s.total_minutes_this_week DESC) as rank
FROM profiles p
JOIN user_stats s ON p.id = s.user_id
WHERE s.total_minutes_this_week > 0
ORDER BY s.total_minutes_this_week DESC
LIMIT 100;

-- =====================================================
-- SCRIPT COMPLETE V2
-- =====================================================

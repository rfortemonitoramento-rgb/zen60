-- =====================================================
-- ZEN60 - SUPABASE DATABASE SCHEMA
-- Complete SQL script to recreate the entire database
-- =====================================================

-- =====================================================
-- 1. ENUMS
-- =====================================================

CREATE TYPE routine_intensity AS ENUM ('light', 'medium', 'heavy');
CREATE TYPE emotion_type AS ENUM ('anxious', 'tired', 'irritated', 'unfocused', 'calm');
CREATE TYPE feedback_type AS ENUM ('better', 'same', 'worse');
CREATE TYPE pause_category AS ENUM (
  'breathing',
  'meditation',
  'stretching',
  'visualization',
  'gratitude',
  'energy',
  'focus',
  'sleep'
);

-- =====================================================
-- 2. TABLES
-- =====================================================

-- Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  age INTEGER,
  profession TEXT,
  routine routine_intensity DEFAULT 'medium',
  main_goal TEXT,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Preferences
CREATE TABLE user_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  favorite_emotions emotion_type[] DEFAULT '{}',
  favorite_categories pause_category[] DEFAULT '{}',
  preferred_times INTEGER[] DEFAULT '{}',
  completed_onboarding BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- User Stats
CREATE TABLE user_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  total_pauses INTEGER DEFAULT 0,
  total_minutes INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_pause_date DATE,
  badges JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Pauses Catalog
CREATE TABLE pauses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category pause_category NOT NULL,
  duration INTEGER DEFAULT 60,
  audio_url TEXT,
  script_text TEXT NOT NULL,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pause Sessions (User History)
CREATE TABLE pause_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  pause_id UUID NOT NULL REFERENCES pauses(id) ON DELETE CASCADE,
  emotion_before emotion_type NOT NULL,
  feedback_after feedback_type,
  completed BOOLEAN DEFAULT false,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Subscription Plans
CREATE TABLE subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  price_brl DECIMAL(10,2) NOT NULL,
  interval TEXT NOT NULL, -- 'month' or 'year'
  features JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Subscriptions
CREATE TABLE user_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES subscription_plans(id),
  status TEXT NOT NULL DEFAULT 'active', -- 'active', 'cancelled', 'expired'
  started_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  keoto_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- =====================================================
-- 3. INDEXES
-- =====================================================

CREATE INDEX idx_user_preferences_user_id ON user_preferences(user_id);
CREATE INDEX idx_user_stats_user_id ON user_stats(user_id);
CREATE INDEX idx_pause_sessions_user_id ON pause_sessions(user_id);
CREATE INDEX idx_pause_sessions_pause_id ON pause_sessions(pause_id);
CREATE INDEX idx_pause_sessions_started_at ON pause_sessions(started_at DESC);
CREATE INDEX idx_pauses_category ON pauses(category);
CREATE INDEX idx_pauses_is_premium ON pauses(is_premium);
CREATE INDEX idx_user_subscriptions_user_id ON user_subscriptions(user_id);
CREATE INDEX idx_user_subscriptions_status ON user_subscriptions(status);

-- =====================================================
-- 4. ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE pauses ENABLE ROW LEVEL SECURITY;
ALTER TABLE pause_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 5. RLS POLICIES
-- =====================================================

-- Profiles Policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- User Preferences Policies
CREATE POLICY "Users can view own preferences"
  ON user_preferences FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own preferences"
  ON user_preferences FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own preferences"
  ON user_preferences FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- User Stats Policies
CREATE POLICY "Users can view own stats"
  ON user_stats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own stats"
  ON user_stats FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own stats"
  ON user_stats FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Pauses Policies (Public read, admin write)
CREATE POLICY "Anyone can view pauses"
  ON pauses FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Only admins can insert pauses"
  ON pauses FOR INSERT
  TO authenticated
  WITH CHECK (false); -- Change to admin check in production

CREATE POLICY "Only admins can update pauses"
  ON pauses FOR UPDATE
  TO authenticated
  USING (false); -- Change to admin check in production

-- Pause Sessions Policies
CREATE POLICY "Users can view own sessions"
  ON pause_sessions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sessions"
  ON pause_sessions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sessions"
  ON pause_sessions FOR UPDATE
  USING (auth.uid() = user_id);

-- Subscription Plans Policies
CREATE POLICY "Anyone can view active plans"
  ON subscription_plans FOR SELECT
  TO authenticated
  USING (is_active = true);

-- User Subscriptions Policies
CREATE POLICY "Users can view own subscription"
  ON user_subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own subscription"
  ON user_subscriptions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own subscription"
  ON user_subscriptions FOR UPDATE
  USING (auth.uid() = user_id);

-- =====================================================
-- 6. FUNCTIONS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to create user profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name, created_at)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', 'Novo Usuário'),
    NOW()
  );
  
  INSERT INTO user_preferences (user_id, completed_onboarding)
  VALUES (NEW.id, false);
  
  INSERT INTO user_stats (user_id)
  VALUES (NEW.id);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update user stats after pause completion
CREATE OR REPLACE FUNCTION update_stats_on_pause_complete()
RETURNS TRIGGER AS $$
DECLARE
  pause_duration INTEGER;
  last_pause DATE;
  new_streak INTEGER;
BEGIN
  IF NEW.completed = true AND (OLD.completed = false OR OLD.completed IS NULL) THEN
    -- Get pause duration
    SELECT duration INTO pause_duration FROM pauses WHERE id = NEW.pause_id;
    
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
      current_streak = new_streak,
      longest_streak = GREATEST(longest_streak, new_streak),
      last_pause_date = CURRENT_DATE,
      updated_at = NOW()
    WHERE user_id = NEW.user_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to check and update premium status
CREATE OR REPLACE FUNCTION update_premium_status()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'active' AND NEW.expires_at > NOW() THEN
    UPDATE profiles SET is_premium = true WHERE id = NEW.user_id;
  ELSIF NEW.status IN ('cancelled', 'expired') OR NEW.expires_at <= NOW() THEN
    UPDATE profiles SET is_premium = false WHERE id = NEW.user_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 7. TRIGGERS
-- =====================================================

-- Trigger to update updated_at on profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger to update updated_at on user_preferences
CREATE TRIGGER update_user_preferences_updated_at
  BEFORE UPDATE ON user_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger to update updated_at on user_stats
CREATE TRIGGER update_user_stats_updated_at
  BEFORE UPDATE ON user_stats
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Trigger to update stats when pause is completed
CREATE TRIGGER on_pause_completed
  AFTER UPDATE ON pause_sessions
  FOR EACH ROW
  EXECUTE FUNCTION update_stats_on_pause_complete();

-- Trigger to update premium status
CREATE TRIGGER on_subscription_change
  AFTER INSERT OR UPDATE ON user_subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION update_premium_status();

-- =====================================================
-- 8. SEED DATA - SUBSCRIPTION PLANS
-- =====================================================

INSERT INTO subscription_plans (name, price_brl, interval, features, is_active) VALUES
('Mensal', 9.90, 'month', 
  '["Áudios ilimitados", "Pausas personalizadas VIP", "Sons exclusivos", "Relatórios semanais", "Desafios de bem-estar", "Download offline"]'::jsonb, 
  true
),
('Anual', 79.00, 'year',
  '["Áudios ilimitados", "Pausas personalizadas VIP", "Sons exclusivos", "Relatórios semanais", "Desafios de bem-estar", "Download offline", "2 meses grátis"]'::jsonb,
  true
);

-- =====================================================
-- 9. SEED DATA - PAUSES CATALOG
-- =====================================================

INSERT INTO pauses (title, description, category, duration, audio_url, script_text, is_premium) VALUES

-- Free Breathing Pauses
(
  'Minuto Anti-Estresse',
  'Respiração profunda para reduzir tensão rapidamente',
  'breathing',
  60,
  '/audio/anti-stress.mp3',
  'Inspire profundamente por 4 segundos... Segure por 4... Expire lentamente por 6... Solte toda a tensão dos ombros... Repita...',
  false
),
(
  'Respiração Energizante',
  'Técnica rápida para aumentar energia e foco',
  'breathing',
  60,
  '/audio/energizing.mp3',
  'Respire rápido pelo nariz 10 vezes... Inspire profundo e segure por 5... Solte com força... Sinta a energia fluir...',
  false
),

-- Free Meditation Pauses
(
  'Minuto Zen',
  'Meditação rápida para clarear a mente',
  'meditation',
  60,
  '/audio/zen-minute.mp3',
  'Feche os olhos suavemente... Observe sua respiração... Deixe os pensamentos passarem como nuvens... Apenas observe...',
  false
),
(
  'Gratidão Express',
  'Momento de reconhecer 3 coisas boas do dia',
  'gratitude',
  60,
  '/audio/gratitude.mp3',
  'Pense em 3 coisas pelas quais você é grato hoje... Visualize cada uma... Sinta a gratidão no peito...',
  false
),

-- Free Focus Pauses
(
  'Minuto Foco',
  'Reativa sua concentração em segundos',
  'focus',
  60,
  '/audio/focus.mp3',
  'Olhe para um ponto fixo... Respire fundo 5 vezes... Visualize sua próxima tarefa com clareza... Você está pronto.',
  false
),

-- Premium Pauses
(
  'Relaxamento Profundo Premium',
  'Body scan completo com áudio ASMR exclusivo',
  'meditation',
  180,
  '/audio/premium-deep-relax.mp3',
  'Comece pelos dedos dos pés... Relaxe cada músculo lentamente... Suba pelas pernas... Quadril... Abdômen... Tórax... Braços... Pescoço... Rosto... Complete relaxamento...',
  true
),
(
  'Visualização de Sucesso',
  'Técnica avançada de visualização para metas',
  'visualization',
  120,
  '/audio/premium-success.mp3',
  'Visualize seu objetivo alcançado... Veja os detalhes... Sinta as emoções... Ouça os sons ao redor... Você já está lá...',
  true
),
(
  'Sono Profundo',
  'Preparação premium para uma noite restauradora',
  'sleep',
  300,
  '/audio/premium-sleep.mp3',
  'Deite confortavelmente... Solte cada parte do corpo... Respire em ondas lentas... Deixe-se flutuar... Durma profundamente...',
  true
),
(
  'Energia Vital',
  'Recarregue completamente com técnicas avançadas',
  'energy',
  90,
  '/audio/premium-energy.mp3',
  'Inspire energia dourada... Ela preenche cada célula... Você brilha... Expire cansaço cinza... Repita até sentir plenitude...',
  true
),
(
  'Alongamento Consciente',
  'Yoga express com áudio guiado premium',
  'stretching',
  120,
  '/audio/premium-stretch.mp3',
  'Alongue os braços para cima... Curve para os lados... Torça suavemente o tronco... Relaxe o pescoço... Sinta cada músculo despertar...',
  true
);

-- =====================================================
-- 10. HELPER VIEWS (Optional)
-- =====================================================

-- View to get user complete data
CREATE VIEW user_complete_data AS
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
  stats.badges
FROM profiles p
LEFT JOIN user_preferences pref ON p.id = pref.user_id
LEFT JOIN user_stats stats ON p.id = stats.user_id;

-- View to get pause sessions with details
CREATE VIEW pause_sessions_detailed AS
SELECT 
  ps.id,
  ps.user_id,
  ps.emotion_before,
  ps.feedback_after,
  ps.completed,
  ps.started_at,
  ps.completed_at,
  p.title AS pause_title,
  p.category AS pause_category,
  p.duration AS pause_duration,
  p.is_premium AS pause_is_premium
FROM pause_sessions ps
JOIN pauses p ON ps.pause_id = p.id;

-- =====================================================
-- SCRIPT COMPLETE
-- =====================================================

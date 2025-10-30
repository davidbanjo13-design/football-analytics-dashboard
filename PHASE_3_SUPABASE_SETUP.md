# Phase 3: Supabase Database Setup

## Database Tables Setup

Follow these steps to create the database tables in Supabase:

### 1. Open Supabase SQL Editor

1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Click on **SQL Editor** in the left sidebar
4. Click **New Query**

### 2. Run This SQL Script

Copy and paste this entire script into the SQL editor and click **Run**:

```sql
-- ============================================
-- MATCHES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS matches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  match_date DATE NOT NULL,
  opponent TEXT NOT NULL,
  result TEXT CHECK (result IN ('Win', 'Loss', 'Draw')) NOT NULL,
  goals_scored INTEGER DEFAULT 0,
  goals_conceded INTEGER DEFAULT 0,
  location TEXT CHECK (location IN ('Home', 'Away')) NOT NULL,
  competition TEXT,
  attendance INTEGER,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- PLAYERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS players (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  jersey_number INTEGER,
  date_of_birth DATE,
  nationality TEXT,
  height_cm INTEGER,
  weight_kg INTEGER,
  status TEXT CHECK (status IN ('Active', 'Injured', 'Suspended', 'Inactive')) DEFAULT 'Active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, jersey_number)
);

-- ============================================
-- PLAYER STATS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS player_stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  player_id UUID REFERENCES players(id) ON DELETE CASCADE NOT NULL,
  match_id UUID REFERENCES matches(id) ON DELETE CASCADE NOT NULL,
  minutes_played INTEGER DEFAULT 0,
  goals INTEGER DEFAULT 0,
  assists INTEGER DEFAULT 0,
  shots INTEGER DEFAULT 0,
  shots_on_target INTEGER DEFAULT 0,
  passes INTEGER DEFAULT 0,
  passes_completed INTEGER DEFAULT 0,
  tackles INTEGER DEFAULT 0,
  interceptions INTEGER DEFAULT 0,
  fouls_committed INTEGER DEFAULT 0,
  fouls_won INTEGER DEFAULT 0,
  yellow_cards INTEGER DEFAULT 0,
  red_cards INTEGER DEFAULT 0,
  saves INTEGER DEFAULT 0,
  rating DECIMAL(3,1) CHECK (rating >= 0 AND rating <= 10),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(player_id, match_id)
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX IF NOT EXISTS idx_matches_user_id ON matches(user_id);
CREATE INDEX IF NOT EXISTS idx_matches_date ON matches(match_date DESC);
CREATE INDEX IF NOT EXISTS idx_players_user_id ON players(user_id);
CREATE INDEX IF NOT EXISTS idx_player_stats_user_id ON player_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_player_stats_player_id ON player_stats(player_id);
CREATE INDEX IF NOT EXISTS idx_player_stats_match_id ON player_stats(match_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_stats ENABLE ROW LEVEL SECURITY;

-- Matches Policies
CREATE POLICY "Users can view their own matches"
  ON matches FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own matches"
  ON matches FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own matches"
  ON matches FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own matches"
  ON matches FOR DELETE
  USING (auth.uid() = user_id);

-- Players Policies
CREATE POLICY "Users can view their own players"
  ON players FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own players"
  ON players FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own players"
  ON players FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own players"
  ON players FOR DELETE
  USING (auth.uid() = user_id);

-- Player Stats Policies
CREATE POLICY "Users can view their own player stats"
  ON player_stats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own player stats"
  ON player_stats FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own player stats"
  ON player_stats FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own player stats"
  ON player_stats FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
CREATE TRIGGER update_matches_updated_at
  BEFORE UPDATE ON matches
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_players_updated_at
  BEFORE UPDATE ON players
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_player_stats_updated_at
  BEFORE UPDATE ON player_stats
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### 3. Set Up Storage Bucket (for CSV files)

1. Go to **Storage** in the left sidebar
2. Click **New bucket**
3. Name it: `uploads`
4. Make it **Private** (not public)
5. Click **Create bucket**

### 4. Set Storage Policies

1. Select the `uploads` bucket
2. Click **Policies**
3. Click **New Policy** under SELECT
4. Choose **Custom** and add:
   - Policy name: `Users can view their own uploads`
   - Target roles: `authenticated`
   - USING expression:
     ```sql
     (bucket_id = 'uploads' AND auth.uid()::text = (storage.foldername(name))[1])
     ```

5. Create another policy for INSERT:
   - Policy name: `Users can upload their own files`
   - Target roles: `authenticated`
   - WITH CHECK expression:
     ```sql
     (bucket_id = 'uploads' AND auth.uid()::text = (storage.foldername(name))[1])
     ```

6. Create another policy for DELETE:
   - Policy name: `Users can delete their own files`
   - Target roles: `authenticated`
   - USING expression:
     ```sql
     (bucket_id = 'uploads' AND auth.uid()::text = (storage.foldername(name))[1])
     ```

### 5. Verify Tables Created

1. Go to **Table Editor** in the left sidebar
2. You should see three tables:
   - `matches`
   - `players`
   - `player_stats`

### 6. Test with Sample Data (Optional)

You can insert a test record to verify everything works:

```sql
-- Test insert (will use your current user_id)
INSERT INTO matches (user_id, match_date, opponent, result, goals_scored, goals_conceded, location)
VALUES (auth.uid(), CURRENT_DATE, 'Test Team', 'Win', 3, 1, 'Home');

-- Verify
SELECT * FROM matches WHERE user_id = auth.uid();
```

## ✅ Setup Complete!

Once you've completed these steps, your database is ready for Phase 3 data uploads!


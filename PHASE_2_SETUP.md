# 🚀 Phase 2 Setup Guide
## Supabase Integration & Authentication

Follow these steps **in order**. I'll help you at each stage!

---

## ✅ Step 1: Create Supabase Project (5 minutes)

### 1.1 Go to Supabase
Open your browser: https://supabase.com

### 1.2 Sign In
Use your existing account

### 1.3 Create New Project
Click **"New Project"**

Fill in:
- **Name:** `Match Analytics Dashboard` (or whatever you like)
- **Database Password:** Choose a strong password
  - ⚠️ **IMPORTANT:** Save this password somewhere safe!
  - You'll need it if you ever want to connect directly to the database
- **Region:** Choose the one closest to you (e.g., "US West" if you're in California)

Click **"Create new project"**

### 1.4 Wait for Setup
⏳ This takes 2-3 minutes. You'll see a progress indicator.

---

## ✅ Step 2: Get Your API Keys (2 minutes)

Once your project is ready:

### 2.1 Go to Settings
1. Click the **⚙️ Settings** icon (bottom left)
2. Click **"API"** in the sidebar

### 2.2 Copy Your Credentials
You'll see two important values:

**Project URL:**
```
https://xxxxxxxxxxxxx.supabase.co
```
Copy this!

**anon public key:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ey...
```
(It's a very long string)
Copy this too!

---

## ✅ Step 3: Add Keys to Your Project (1 minute)

### 3.1 Create Environment File

In your project folder, create a file named `.env.local`

**Location:** `/Users/david/Desktop/match & Player Analytics Dashboard/.env.local`

### 3.2 Add Your Credentials

Paste this into `.env.local`:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Replace** `your-project-id.supabase.co` and `your-anon-key-here` with your actual values!

### 3.3 Save the File

⚠️ **Important:** Make sure the file is named `.env.local` (with the dot at the beginning)

---

## ✅ Step 4: Create Database Tables (3 minutes)

### 4.1 Open SQL Editor
In your Supabase dashboard:
1. Click **"SQL Editor"** (on the left sidebar)
2. Click **"New query"**

### 4.2 Run the Setup Script

Copy the ENTIRE script below and paste it into the SQL editor, then click **"Run"**:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  role TEXT CHECK (role IN ('manager', 'coach', 'analyst', 'player')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Matches table
CREATE TABLE public.matches (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  home_team TEXT NOT NULL,
  away_team TEXT NOT NULL,
  home_score INTEGER,
  away_score INTEGER,
  venue TEXT,
  attendance INTEGER,
  referee TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Players table
CREATE TABLE public.players (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  position TEXT,
  team TEXT,
  jersey_number INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Player stats table
CREATE TABLE public.player_stats (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  match_id UUID REFERENCES public.matches(id) ON DELETE CASCADE,
  player_id UUID REFERENCES public.players(id) ON DELETE CASCADE,
  player_name TEXT NOT NULL,
  team TEXT NOT NULL,
  position TEXT,
  minutes_played INTEGER DEFAULT 0,
  goals INTEGER DEFAULT 0,
  assists INTEGER DEFAULT 0,
  shots INTEGER DEFAULT 0,
  shots_on_target INTEGER DEFAULT 0,
  passes_completed INTEGER DEFAULT 0,
  passes_attempted INTEGER DEFAULT 0,
  pass_accuracy DECIMAL(5,2),
  tackles INTEGER DEFAULT 0,
  interceptions INTEGER DEFAULT 0,
  fouls_committed INTEGER DEFAULT 0,
  yellow_cards INTEGER DEFAULT 0,
  red_cards INTEGER DEFAULT 0,
  distance_covered_km DECIMAL(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Team stats table
CREATE TABLE public.team_stats (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  match_id UUID REFERENCES public.matches(id) ON DELETE CASCADE,
  team TEXT NOT NULL,
  possession DECIMAL(5,2),
  shots INTEGER DEFAULT 0,
  shots_on_target INTEGER DEFAULT 0,
  corners INTEGER DEFAULT 0,
  offsides INTEGER DEFAULT 0,
  fouls INTEGER DEFAULT 0,
  yellow_cards INTEGER DEFAULT 0,
  red_cards INTEGER DEFAULT 0,
  pass_accuracy DECIMAL(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_stats ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- Matches policies
CREATE POLICY "Users can view their own matches"
  ON public.matches FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own matches"
  ON public.matches FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own matches"
  ON public.matches FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own matches"
  ON public.matches FOR DELETE
  USING (auth.uid() = user_id);

-- Players policies
CREATE POLICY "Users can view their own players"
  ON public.players FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own players"
  ON public.players FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own players"
  ON public.players FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own players"
  ON public.players FOR DELETE
  USING (auth.uid() = user_id);

-- Player stats policies
CREATE POLICY "Users can view player stats for their matches"
  ON public.player_stats FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.matches
      WHERE matches.id = player_stats.match_id
      AND matches.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert player stats for their matches"
  ON public.player_stats FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.matches
      WHERE matches.id = player_stats.match_id
      AND matches.user_id = auth.uid()
    )
  );

-- Team stats policies
CREATE POLICY "Users can view team stats for their matches"
  ON public.team_stats FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.matches
      WHERE matches.id = team_stats.match_id
      AND matches.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert team stats for their matches"
  ON public.team_stats FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.matches
      WHERE matches.id = team_stats.match_id
      AND matches.user_id = auth.uid()
    )
  );

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create indexes for better performance
CREATE INDEX idx_matches_user_id ON public.matches(user_id);
CREATE INDEX idx_matches_date ON public.matches(date);
CREATE INDEX idx_players_user_id ON public.players(user_id);
CREATE INDEX idx_player_stats_match_id ON public.player_stats(match_id);
CREATE INDEX idx_player_stats_player_id ON public.player_stats(player_id);
CREATE INDEX idx_team_stats_match_id ON public.team_stats(match_id);
```

### 4.3 Verify Success
You should see: **"Success. No rows returned"**

This means all tables were created successfully!

---

## ✅ Step 5: Configure Authentication (2 minutes)

### 5.1 Go to Authentication Settings
1. Click **"Authentication"** in the left sidebar
2. Click **"Providers"**

### 5.2 Enable Email Authentication
1. Find **"Email"**
2. Make sure the toggle is **ON** (green)
3. Scroll down to **"Email confirmation"**
4. For development, **DISABLE** "Enable email confirmations"
   - We'll turn this back on for production!
5. Click **"Save"**

---

## ✅ Step 6: Restart Your Development Server

Now that we have Supabase configured, restart your Next.js server:

### 6.1 Stop the Server
In your terminal, press `Ctrl+C`

### 6.2 Start It Again
```bash
npm run dev
```

---

## 🎉 You're Done with Supabase Setup!

Your backend is now ready. Let me know when you've:
1. ✅ Created your Supabase project
2. ✅ Added your API keys to `.env.local`
3. ✅ Run the SQL script
4. ✅ Enabled email authentication
5. ✅ Restarted your dev server

Then I'll connect the login and signup pages to work with real authentication!

---

## 🆘 Need Help?

**Can't find something?**
- Make sure you're in the right Supabase project
- Check the left sidebar for navigation

**SQL script error?**
- Make sure you copied the ENTIRE script
- It should start with `CREATE EXTENSION` and end with `CREATE INDEX`

**Environment variables not working?**
- Make sure the file is named `.env.local` (with a dot)
- Make sure it's in the project root folder
- Restart your dev server after creating it

**Let me know if you hit any issues!** 🚀


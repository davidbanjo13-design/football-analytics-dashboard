# 🔐 Supabase Setup Guide
## Phase 2: Backend Integration

This guide will walk you through setting up Supabase for your Match & Player Analytics Dashboard.

---

## 📋 What You'll Set Up

1. Supabase Project
2. Database Tables
3. Authentication
4. Storage Buckets
5. Environment Variables

---

## Step 1: Create Supabase Project

### 1.1 Sign In
1. Go to [supabase.com](https://supabase.com)
2. Sign in with your account

### 1.2 Create New Project
1. Click **"New Project"**
2. Fill in:
   - **Name:** Match Analytics Dashboard
   - **Database Password:** (choose a strong password and save it!)
   - **Region:** (choose closest to you)
3. Click **"Create new project"**
4. Wait 2-3 minutes for setup to complete

---

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, click **"Settings"** (gear icon)
2. Click **"API"** in the left sidebar
3. Copy these two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

### 2.1 Add to Your Project

1. In your project folder, find `.env.local.example`
2. Create a **new file** called `.env.local` (no `.example`)
3. Add your values:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

4. **Save the file**

---

## Step 3: Create Database Tables

### 3.1 Open SQL Editor
1. In Supabase dashboard, click **"SQL Editor"**
2. Click **"New query"**

### 3.2 Run This SQL Script

Copy and paste this entire script, then click **"Run"**:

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

-- Player stats policies (linked through matches)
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

-- Team stats policies (linked through matches)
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

✅ You should see: **"Success. No rows returned"**

---

## Step 4: Set Up Storage (For File Uploads)

### 4.1 Create Storage Bucket
1. In Supabase dashboard, click **"Storage"**
2. Click **"Create bucket"**
3. Name it: `match-data`
4. Keep it **Private** (checked)
5. Click **"Create bucket"**

### 4.2 Set Storage Policies
1. Click on the `match-data` bucket
2. Click **"Policies"** tab
3. Click **"New policy"**
4. Select **"Custom"**
5. Add this policy:

**Name:** Users can upload their own files

```sql
-- For INSERT (upload)
CREATE POLICY "Users can upload their own files"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'match-data' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- For SELECT (download)
CREATE POLICY "Users can download their own files"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'match-data' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
```

---

## Step 5: Enable Authentication Methods

### 5.1 Configure Email Auth
1. Click **"Authentication"** → **"Providers"**
2. Find **"Email"**
3. Make sure it's **enabled** (toggle should be green)
4. Scroll down to **"Email confirmation"**
5. For development, you can disable **"Enable email confirmations"**
   - (Turn it back ON for production!)

### 5.2 (Optional) Add Social Auth
You can enable Google, GitHub, etc., but email is enough for now.

---

## Step 6: Test Your Setup

### 6.1 Create Test Supabase Client

Create this file: `src/lib/supabase.ts`

```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### 6.2 Test Authentication

Try signing up through your app:
1. Run `npm run dev`
2. Go to http://localhost:3000/auth/signup
3. Fill in the form
4. Check Supabase dashboard → **"Authentication"** → **"Users"**
5. You should see your new user!

---

## 🎉 You're Done!

Your Supabase backend is now ready. Here's what you have:

✅ Database tables for matches, players, and stats
✅ Row-level security (users only see their own data)
✅ Authentication system
✅ Storage bucket for file uploads
✅ Automatic profile creation on signup

---

## 🔒 Security Best Practices

1. **Never commit `.env.local`** to GitHub (it's already in `.gitignore`)
2. **Use environment variables** for all sensitive data
3. **Keep email confirmation ON** in production
4. **Use strong passwords** for your Supabase project
5. **Regularly review your database policies**

---

## 📚 Next Steps

Now you're ready to:
1. Implement authentication in your React components
2. Build the file upload feature
3. Create data visualization components
4. Add player comparison functionality

Let's do it! 🚀

---

## 🆘 Troubleshooting

### Can't connect to Supabase?
- Check your `.env.local` file exists
- Verify the URL and key are correct (no extra spaces)
- Restart your dev server: `Ctrl+C` then `npm run dev`

### Authentication not working?
- Check Supabase dashboard → Authentication → Users
- Look for error messages in browser console (F12)
- Verify email confirmation is disabled (for dev)

### Database errors?
- Make sure you ran the entire SQL script
- Check SQL Editor for error messages
- Verify Row Level Security is enabled

### Need Help?
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)

---

**Ready to build Phase 2!** 🎯


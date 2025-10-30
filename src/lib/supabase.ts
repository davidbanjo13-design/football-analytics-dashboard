import { createClient } from '@supabase/supabase-js';

// Get environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Validate that environment variables are set
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please check your .env.local file.'
  );
}

// Create a single supabase client for interacting with your database
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our database
export type Profile = {
  id: string;
  full_name: string | null;
  role: 'manager' | 'coach' | 'analyst' | 'player' | null;
  created_at: string;
  updated_at: string;
};

export type Match = {
  id: string;
  user_id: string;
  date: string;
  home_team: string;
  away_team: string;
  home_score: number | null;
  away_score: number | null;
  venue: string | null;
  attendance: number | null;
  referee: string | null;
  created_at: string;
  updated_at: string;
};

export type Player = {
  id: string;
  user_id: string;
  name: string;
  position: string | null;
  team: string | null;
  jersey_number: number | null;
  created_at: string;
  updated_at: string;
};

export type PlayerStats = {
  id: string;
  match_id: string;
  player_id: string;
  player_name: string;
  team: string;
  position: string | null;
  minutes_played: number;
  goals: number;
  assists: number;
  shots: number;
  shots_on_target: number;
  passes_completed: number;
  passes_attempted: number;
  pass_accuracy: number | null;
  tackles: number;
  interceptions: number;
  fouls_committed: number;
  yellow_cards: number;
  red_cards: number;
  distance_covered_km: number | null;
  created_at: string;
};


import { supabase } from './supabase';
import type { ParsedMatch, ParsedPlayer, ParsedPlayerStat } from './csvParser';

export interface Match {
  id: string;
  user_id: string;
  match_date: string;
  opponent: string;
  result: string;
  goals_scored: number;
  goals_conceded: number;
  location: string;
  competition?: string;
  attendance?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Player {
  id: string;
  user_id: string;
  name: string;
  position: string;
  jersey_number?: number;
  date_of_birth?: string;
  nationality?: string;
  height_cm?: number;
  weight_kg?: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface PlayerStat {
  id: string;
  user_id: string;
  player_id: string;
  match_id: string;
  minutes_played: number;
  goals: number;
  assists: number;
  shots: number;
  shots_on_target: number;
  passes: number;
  passes_completed: number;
  tackles: number;
  interceptions: number;
  fouls_committed: number;
  fouls_won: number;
  yellow_cards: number;
  red_cards: number;
  saves: number;
  rating?: number;
  created_at: string;
  updated_at: string;
}

/**
 * Insert matches into database
 */
export async function insertMatches(matches: ParsedMatch[]) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }
  
  const matchesWithUserId = matches.map(match => ({
    ...match,
    user_id: user.id,
  }));
  
  const { data, error } = await supabase
    .from('matches')
    .insert(matchesWithUserId)
    .select();
  
  if (error) {
    throw new Error(`Failed to insert matches: ${error.message}`);
  }
  
  return data;
}

/**
 * Insert players into database
 */
export async function insertPlayers(players: ParsedPlayer[]) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }
  
  const playersWithUserId = players.map(player => ({
    ...player,
    user_id: user.id,
  }));
  
  const { data, error } = await supabase
    .from('players')
    .insert(playersWithUserId)
    .select();
  
  if (error) {
    throw new Error(`Failed to insert players: ${error.message}`);
  }
  
  return data;
}

/**
 * Insert player stats into database
 * Note: This requires matching player names and match dates to get IDs
 */
export async function insertPlayerStats(stats: ParsedPlayerStat[]) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }
  
  // Get all players and matches for this user
  const { data: players, error: playersError } = await supabase
    .from('players')
    .select('id, name')
    .eq('user_id', user.id);
  
  const { data: matches, error: matchesError } = await supabase
    .from('matches')
    .select('id, match_date, opponent')
    .eq('user_id', user.id);
  
  if (playersError || matchesError) {
    throw new Error('Failed to fetch players or matches');
  }
  
  // Create lookup maps
  const playerMap = new Map(players?.map(p => [p.name.toLowerCase(), p.id]));
  const matchMap = new Map(
    matches?.map(m => [`${m.match_date}-${m.opponent.toLowerCase()}`, m.id])
  );
  
  // Match stats with player and match IDs
  const statsWithIds = stats
    .map(stat => {
      const playerId = playerMap.get(stat.player_name.toLowerCase());
      const matchId = matchMap.get(`${stat.match_date}-${stat.opponent.toLowerCase()}`);
      
      if (!playerId || !matchId) {
        return null;
      }
      
      return {
        user_id: user.id,
        player_id: playerId,
        match_id: matchId,
        minutes_played: stat.minutes_played || 0,
        goals: stat.goals || 0,
        assists: stat.assists || 0,
        shots: stat.shots || 0,
        shots_on_target: stat.shots_on_target || 0,
        passes: stat.passes || 0,
        passes_completed: stat.passes_completed || 0,
        tackles: stat.tackles || 0,
        interceptions: stat.interceptions || 0,
        fouls_committed: stat.fouls_committed || 0,
        fouls_won: stat.fouls_won || 0,
        yellow_cards: stat.yellow_cards || 0,
        red_cards: stat.red_cards || 0,
        saves: stat.saves || 0,
        rating: stat.rating,
      };
    })
    .filter(stat => stat !== null);
  
  if (statsWithIds.length === 0) {
    throw new Error('No matching players or matches found for player stats');
  }
  
  const { data, error } = await supabase
    .from('player_stats')
    .insert(statsWithIds)
    .select();
  
  if (error) {
    throw new Error(`Failed to insert player stats: ${error.message}`);
  }
  
  return data;
}

/**
 * Get all matches for current user
 */
export async function getMatches(): Promise<Match[]> {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }
  
  const { data, error } = await supabase
    .from('matches')
    .select('*')
    .eq('user_id', user.id)
    .order('match_date', { ascending: false });
  
  if (error) {
    throw new Error(`Failed to fetch matches: ${error.message}`);
  }
  
  return data || [];
}

/**
 * Get all players for current user
 */
export async function getPlayers(): Promise<Player[]> {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }
  
  const { data, error } = await supabase
    .from('players')
    .select('*')
    .eq('user_id', user.id)
    .order('name', { ascending: true });
  
  if (error) {
    throw new Error(`Failed to fetch players: ${error.message}`);
  }
  
  return data || [];
}

/**
 * Get all player stats for current user
 */
export async function getPlayerStats(): Promise<PlayerStat[]> {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }
  
  const { data, error } = await supabase
    .from('player_stats')
    .select('*')
    .eq('user_id', user.id);
  
  if (error) {
    throw new Error(`Failed to fetch player stats: ${error.message}`);
  }
  
  return data || [];
}

/**
 * Upload file to Supabase Storage
 */
export async function uploadFile(file: File) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }
  
  const fileName = `${user.id}/${Date.now()}_${file.name}`;
  
  const { data, error } = await supabase.storage
    .from('uploads')
    .upload(fileName, file);
  
  if (error) {
    throw new Error(`Failed to upload file: ${error.message}`);
  }
  
  return data;
}


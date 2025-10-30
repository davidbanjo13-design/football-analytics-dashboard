import Papa from 'papaparse';

export interface ParsedMatch {
  match_date: string;
  opponent: string;
  result: 'Win' | 'Loss' | 'Draw';
  goals_scored: number;
  goals_conceded: number;
  location: 'Home' | 'Away';
  competition?: string;
  attendance?: number;
  notes?: string;
}

export interface ParsedPlayer {
  name: string;
  position: string;
  jersey_number?: number;
  date_of_birth?: string;
  nationality?: string;
  height_cm?: number;
  weight_kg?: number;
  status?: 'Active' | 'Injured' | 'Suspended' | 'Inactive';
}

export interface ParsedPlayerStat {
  player_name: string;
  match_date: string;
  opponent: string;
  minutes_played?: number;
  goals?: number;
  assists?: number;
  shots?: number;
  shots_on_target?: number;
  passes?: number;
  passes_completed?: number;
  tackles?: number;
  interceptions?: number;
  fouls_committed?: number;
  fouls_won?: number;
  yellow_cards?: number;
  red_cards?: number;
  saves?: number;
  rating?: number;
}

export type ParsedData = ParsedMatch | ParsedPlayer | ParsedPlayerStat;

export interface ParseResult {
  success: boolean;
  data?: ParsedData[];
  error?: string;
  type?: 'matches' | 'players' | 'player_stats';
}

/**
 * Detect the type of CSV file based on column headers
 */
function detectCsvType(headers: string[]): 'matches' | 'players' | 'player_stats' | null {
  const headerSet = new Set(headers.map(h => h.toLowerCase().trim()));
  
  // Match detection logic
  if (headerSet.has('match_date') && headerSet.has('opponent')) {
    return 'matches';
  }
  
  // Player detection logic
  if (headerSet.has('name') && headerSet.has('position') && !headerSet.has('match_date')) {
    return 'players';
  }
  
  // Player stats detection logic
  if (headerSet.has('player_name') && headerSet.has('match_date')) {
    return 'player_stats';
  }
  
  return null;
}

/**
 * Validate and transform match data
 */
function validateMatch(row: any): ParsedMatch | null {
  if (!row.match_date || !row.opponent || !row.result) {
    return null;
  }
  
  const result = row.result?.trim();
  if (!['Win', 'Loss', 'Draw'].includes(result)) {
    return null;
  }
  
  const location = row.location?.trim();
  if (!['Home', 'Away'].includes(location)) {
    return null;
  }
  
  return {
    match_date: row.match_date,
    opponent: row.opponent.trim(),
    result: result as 'Win' | 'Loss' | 'Draw',
    goals_scored: parseInt(row.goals_scored) || 0,
    goals_conceded: parseInt(row.goals_conceded) || 0,
    location: location as 'Home' | 'Away',
    competition: row.competition?.trim() || undefined,
    attendance: row.attendance ? parseInt(row.attendance) : undefined,
    notes: row.notes?.trim() || undefined,
  };
}

/**
 * Validate and transform player data
 */
function validatePlayer(row: any): ParsedPlayer | null {
  if (!row.name || !row.position) {
    return null;
  }
  
  return {
    name: row.name.trim(),
    position: row.position.trim(),
    jersey_number: row.jersey_number ? parseInt(row.jersey_number) : undefined,
    date_of_birth: row.date_of_birth || undefined,
    nationality: row.nationality?.trim() || undefined,
    height_cm: row.height_cm ? parseInt(row.height_cm) : undefined,
    weight_kg: row.weight_kg ? parseInt(row.weight_kg) : undefined,
    status: (row.status?.trim() as any) || 'Active',
  };
}

/**
 * Validate and transform player stats data
 */
function validatePlayerStat(row: any): ParsedPlayerStat | null {
  if (!row.player_name || !row.match_date || !row.opponent) {
    return null;
  }
  
  return {
    player_name: row.player_name.trim(),
    match_date: row.match_date,
    opponent: row.opponent.trim(),
    minutes_played: row.minutes_played ? parseInt(row.minutes_played) : 0,
    goals: row.goals ? parseInt(row.goals) : 0,
    assists: row.assists ? parseInt(row.assists) : 0,
    shots: row.shots ? parseInt(row.shots) : 0,
    shots_on_target: row.shots_on_target ? parseInt(row.shots_on_target) : 0,
    passes: row.passes ? parseInt(row.passes) : 0,
    passes_completed: row.passes_completed ? parseInt(row.passes_completed) : 0,
    tackles: row.tackles ? parseInt(row.tackles) : 0,
    interceptions: row.interceptions ? parseInt(row.interceptions) : 0,
    fouls_committed: row.fouls_committed ? parseInt(row.fouls_committed) : 0,
    fouls_won: row.fouls_won ? parseInt(row.fouls_won) : 0,
    yellow_cards: row.yellow_cards ? parseInt(row.yellow_cards) : 0,
    red_cards: row.red_cards ? parseInt(row.red_cards) : 0,
    saves: row.saves ? parseInt(row.saves) : 0,
    rating: row.rating ? parseFloat(row.rating) : undefined,
  };
}

/**
 * Parse CSV file and return structured data
 */
export function parseCsv(file: File): Promise<ParseResult> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header: string) => header.toLowerCase().trim().replace(/\s+/g, '_'),
      complete: (results) => {
        if (results.errors.length > 0) {
          resolve({
            success: false,
            error: `CSV parsing error: ${results.errors[0].message}`,
          });
          return;
        }
        
        if (results.data.length === 0) {
          resolve({
            success: false,
            error: 'CSV file is empty',
          });
          return;
        }
        
        // Detect CSV type from headers
        const headers = results.meta.fields || [];
        const csvType = detectCsvType(headers);
        
        if (!csvType) {
          resolve({
            success: false,
            error: 'Unable to detect CSV type. Please ensure your file has the correct headers.',
          });
          return;
        }
        
        // Validate and transform data based on type
        let validData: ParsedData[] = [];
        let invalidCount = 0;
        
        for (const row of results.data as any[]) {
          let validatedRow: ParsedData | null = null;
          
          switch (csvType) {
            case 'matches':
              validatedRow = validateMatch(row);
              break;
            case 'players':
              validatedRow = validatePlayer(row);
              break;
            case 'player_stats':
              validatedRow = validatePlayerStat(row);
              break;
          }
          
          if (validatedRow) {
            validData.push(validatedRow);
          } else {
            invalidCount++;
          }
        }
        
        if (validData.length === 0) {
          resolve({
            success: false,
            error: 'No valid data found in CSV file. Please check your data format.',
          });
          return;
        }
        
        resolve({
          success: true,
          data: validData,
          type: csvType,
          error: invalidCount > 0 ? `${invalidCount} invalid rows were skipped` : undefined,
        });
      },
      error: (error) => {
        resolve({
          success: false,
          error: `Failed to parse CSV: ${error.message}`,
        });
      },
    });
  });
}

/**
 * Generate CSV template for download
 */
export function generateCsvTemplate(type: 'matches' | 'players' | 'player_stats'): string {
  const templates = {
    matches: `match_date,opponent,result,goals_scored,goals_conceded,location,competition,attendance,notes
2024-01-15,Arsenal,Win,3,1,Home,Premier League,45000,Great performance
2024-01-22,Chelsea,Draw,2,2,Away,Premier League,41000,
2024-01-29,Liverpool,Loss,1,2,Home,Premier League,46000,Tough match`,
    
    players: `name,position,jersey_number,date_of_birth,nationality,height_cm,weight_kg,status
John Doe,Forward,9,1995-05-20,England,185,80,Active
Jane Smith,Midfielder,10,1997-03-15,Spain,175,70,Active
Mike Johnson,Defender,4,1993-08-10,France,190,85,Active`,
    
    player_stats: `player_name,match_date,opponent,minutes_played,goals,assists,shots,shots_on_target,passes,passes_completed,tackles,interceptions,fouls_committed,fouls_won,yellow_cards,red_cards,saves,rating
John Doe,2024-01-15,Arsenal,90,2,1,5,3,45,40,0,0,1,2,0,0,0,8.5
Jane Smith,2024-01-15,Arsenal,90,0,2,3,2,78,72,3,2,0,1,0,0,0,7.8
Mike Johnson,2024-01-15,Arsenal,90,0,0,1,0,65,58,5,4,2,0,1,0,0,7.5`,
  };
  
  return templates[type];
}


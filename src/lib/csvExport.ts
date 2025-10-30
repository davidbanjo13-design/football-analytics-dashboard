/**
 * CSV Export Utilities
 * Converts data to CSV format and triggers download
 */

import type { Match, Player, PlayerStat } from './database';

/**
 * Convert array of objects to CSV string
 */
function convertToCSV(data: any[], headers: string[]): string {
  const csvRows = [];
  
  // Add header row
  csvRows.push(headers.join(','));
  
  // Add data rows
  for (const row of data) {
    const values = headers.map(header => {
      const value = row[header];
      // Escape values that contain commas or quotes
      const escaped = String(value || '').replace(/"/g, '""');
      return value !== null && value !== undefined ? `"${escaped}"` : '""';
    });
    csvRows.push(values.join(','));
  }
  
  return csvRows.join('\n');
}

/**
 * Trigger file download in browser
 */
function downloadFile(content: string, filename: string, contentType: string = 'text/csv') {
  const blob = new Blob([content], { type: contentType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

/**
 * Export matches to CSV
 */
export function exportMatchesToCSV(matches: Match[]) {
  if (matches.length === 0) {
    throw new Error('No matches to export');
  }
  
  const headers = [
    'match_date',
    'opponent',
    'competition',
    'location',
    'goals_scored',
    'goals_conceded',
    'result',
    'attendance',
    'notes'
  ];
  
  const csvContent = convertToCSV(matches, headers);
  const timestamp = new Date().toISOString().split('T')[0];
  const filename = `matches_export_${timestamp}.csv`;
  
  downloadFile(csvContent, filename);
}

/**
 * Export players to CSV
 */
export function exportPlayersToCSV(players: Player[]) {
  if (players.length === 0) {
    throw new Error('No players to export');
  }
  
  const headers = [
    'name',
    'position',
    'jersey_number',
    'nationality',
    'height_cm',
    'weight_kg',
    'date_of_birth',
    'status'
  ];
  
  const csvContent = convertToCSV(players, headers);
  const timestamp = new Date().toISOString().split('T')[0];
  const filename = `players_export_${timestamp}.csv`;
  
  downloadFile(csvContent, filename);
}

/**
 * Export player stats to CSV
 */
export function exportPlayerStatsToCSV(stats: PlayerStat[]) {
  if (stats.length === 0) {
    throw new Error('No player stats to export');
  }
  
  const headers = [
    'player_id',
    'match_id',
    'minutes_played',
    'goals',
    'assists',
    'shots',
    'shots_on_target',
    'passes',
    'accurate_passes',
    'tackles',
    'interceptions',
    'clearances',
    'fouls_committed',
    'fouls_suffered',
    'yellow_cards',
    'red_cards',
    'offsides',
    'saves',
    'penalties_saved'
  ];
  
  const csvContent = convertToCSV(stats, headers);
  const timestamp = new Date().toISOString().split('T')[0];
  const filename = `player_stats_export_${timestamp}.csv`;
  
  downloadFile(csvContent, filename);
}

/**
 * Export all data as a ZIP (future enhancement)
 * For now, just export all separately
 */
export function exportAllData(matches: Match[], players: Player[], stats: PlayerStat[]) {
  try {
    if (matches.length > 0) exportMatchesToCSV(matches);
    if (players.length > 0) exportPlayersToCSV(players);
    if (stats.length > 0) exportPlayerStatsToCSV(stats);
    return true;
  } catch (error) {
    console.error('Export error:', error);
    return false;
  }
}


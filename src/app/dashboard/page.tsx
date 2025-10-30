"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BarChart3, Users, Upload, FileText, TrendingUp, Activity, LogOut, User, Trophy, Target, PieChart, Download } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { getMatches, getPlayers, getPlayerStats } from "@/lib/database";
import type { Match, Player, PlayerStat } from "@/lib/database";
import { exportMatchesToCSV, exportPlayersToCSV, exportPlayerStatsToCSV } from "@/lib/csvExport";

function DashboardContent() {
  const [activeTab, setActiveTab] = useState("overview");
  const { user, signOut } = useAuth();
  const [matches, setMatches] = useState<Match[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [playerStats, setPlayerStats] = useState<PlayerStat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [matchesData, playersData, statsData] = await Promise.all([
          getMatches(),
          getPlayers(),
          getPlayerStats(),
        ]);
        setMatches(matchesData);
        setPlayers(playersData);
        setPlayerStats(statsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleExportMatches = () => {
    try {
      exportMatchesToCSV(matches);
    } catch (error: any) {
      alert(error.message || "Export failed");
    }
  };

  const handleExportPlayers = () => {
    try {
      exportPlayersToCSV(players);
    } catch (error: any) {
      alert(error.message || "Export failed");
    }
  };

  const handleExportStats = () => {
    try {
      exportPlayerStatsToCSV(playerStats);
    } catch (error: any) {
      alert(error.message || "Export failed");
    }
  };

  // Calculate statistics
  const totalGoalsScored = matches.reduce((sum, m) => sum + m.goals_scored, 0);
  const totalWins = matches.filter(m => m.result === 'Win').length;
  const winRate = matches.length > 0 ? Math.round((totalWins / matches.length) * 100) : 0;

  const stats = [
    { label: "Total Matches", value: matches.length.toString(), icon: <Activity className="w-6 h-6" />, color: "bg-blue-500" },
    { label: "Players Tracked", value: players.length.toString(), icon: <Users className="w-6 h-6" />, color: "bg-green-500" },
    { label: "Goals Scored", value: totalGoalsScored.toString(), icon: <Target className="w-6 h-6" />, color: "bg-purple-500" },
    { label: "Win Rate", value: `${winRate}%`, icon: <Trophy className="w-6 h-6" />, color: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-2 text-blue-200">
                <User className="w-4 h-4" />
                <span className="text-sm">{user?.email}</span>
              </div>
              <button 
                onClick={handleSignOut}
                className="flex items-center gap-2 text-white hover:text-accent-400 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg text-white`}>
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-blue-200">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 mb-6">
          <div className="flex flex-wrap gap-2 p-4">
            {["overview", "matches", "players", "upload", "reports"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg capitalize transition-colors ${
                  activeTab === tab
                    ? "bg-accent-500 text-white"
                    : "bg-white/5 text-blue-200 hover:bg-white/10"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20"
        >
              {activeTab === "overview" && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-4">Dashboard Overview</h2>
                  <p className="text-blue-200 mb-6">
                    Welcome to your analytics dashboard. Here you can view all your match data,
                    player statistics, and generate reports.
                  </p>
                  
                  {/* Quick Actions */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <Link
                      href="/dashboard/analytics"
                      className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-lg p-6 hover:from-purple-500/30 hover:to-purple-600/30 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-purple-500/30 p-3 rounded-lg group-hover:scale-110 transition-transform">
                          <PieChart className="w-6 h-6 text-purple-300" />
                        </div>
                        <div>
                          <div className="text-white font-semibold">View Analytics</div>
                          <div className="text-sm text-purple-200">Interactive charts & insights</div>
                        </div>
                      </div>
                    </Link>
                    <Link
                      href="/dashboard/upload"
                      className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-lg p-6 hover:from-blue-500/30 hover:to-blue-600/30 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-500/30 p-3 rounded-lg group-hover:scale-110 transition-transform">
                          <Upload className="w-6 h-6 text-blue-300" />
                        </div>
                        <div>
                          <div className="text-white font-semibold">Upload Data</div>
                          <div className="text-sm text-blue-200">Add matches & players</div>
                        </div>
                      </div>
                    </Link>
                    <button
                      onClick={() => setActiveTab("reports")}
                      className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-lg p-6 hover:from-green-500/30 hover:to-green-600/30 transition-all group text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-green-500/30 p-3 rounded-lg group-hover:scale-110 transition-transform">
                          <FileText className="w-6 h-6 text-green-300" />
                        </div>
                        <div>
                          <div className="text-white font-semibold">Generate Reports</div>
                          <div className="text-sm text-green-200">Export performance data</div>
                        </div>
                      </div>
                    </button>
                  </div>

                  {loading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="w-8 h-8 border-4 border-accent-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  ) : matches.length === 0 ? (
                    <div className="bg-white/5 rounded-lg p-12 text-center">
                      <Upload className="w-16 h-16 text-accent-400 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-white mb-2">No Data Yet</h3>
                      <p className="text-blue-200 mb-6">Start by uploading your first match data!</p>
                      <Link 
                        href="/dashboard/upload"
                        className="inline-block bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 rounded-lg transition-colors"
                      >
                        Upload Data
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white/5 rounded-lg p-6">
                        <h3 className="text-xl font-semibold text-white mb-4">Recent Matches</h3>
                        <div className="space-y-3">
                          {matches.slice(0, 5).map((match) => (
                            <div key={match.id} className="bg-white/5 rounded-lg p-3 flex items-center justify-between">
                              <div>
                                <div className="text-white font-medium">{match.opponent}</div>
                                <div className="text-sm text-blue-300">{new Date(match.match_date).toLocaleDateString()}</div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="text-white font-bold">{match.goals_scored} - {match.goals_conceded}</div>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                  match.result === 'Win' ? 'bg-green-500/20 text-green-300' :
                                  match.result === 'Loss' ? 'bg-red-500/20 text-red-300' :
                                  'bg-yellow-500/20 text-yellow-300'
                                }`}>
                                  {match.result}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-6">
                        <h3 className="text-xl font-semibold text-white mb-4">Quick Stats</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-blue-200">Wins</span>
                            <span className="text-white font-bold">{matches.filter(m => m.result === 'Win').length}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-blue-200">Draws</span>
                            <span className="text-white font-bold">{matches.filter(m => m.result === 'Draw').length}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-blue-200">Losses</span>
                            <span className="text-white font-bold">{matches.filter(m => m.result === 'Loss').length}</span>
                          </div>
                          <div className="flex justify-between items-center border-t border-white/10 pt-4">
                            <span className="text-blue-200">Active Players</span>
                            <span className="text-white font-bold">{players.filter(p => p.status === 'Active').length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "matches" && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">Match History</h2>
                    {matches.length > 0 && (
                      <button
                        onClick={handleExportMatches}
                        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Export CSV
                      </button>
                    )}
                  </div>
                  {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="w-8 h-8 border-4 border-accent-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : matches.length === 0 ? (
                <div className="bg-white/5 rounded-lg p-12 text-center">
                  <Activity className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">No Matches Yet</h3>
                  <p className="text-blue-200">Upload match data to see your history here.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {matches.map((match) => (
                    <div key={match.id} className="bg-white/5 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-1">{match.opponent}</h3>
                          <p className="text-sm text-blue-300">
                            {new Date(match.match_date).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              year: 'numeric', 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-white mb-1">
                            {match.goals_scored} - {match.goals_conceded}
                          </div>
                          <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                            match.result === 'Win' ? 'bg-green-500/20 text-green-300' :
                            match.result === 'Loss' ? 'bg-red-500/20 text-red-300' :
                            'bg-yellow-500/20 text-yellow-300'
                          }`}>
                            {match.result}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-blue-300">Location</span>
                          <div className="text-white font-medium">{match.location}</div>
                        </div>
                        {match.competition && (
                          <div>
                            <span className="text-blue-300">Competition</span>
                            <div className="text-white font-medium">{match.competition}</div>
                          </div>
                        )}
                        {match.attendance && (
                          <div>
                            <span className="text-blue-300">Attendance</span>
                            <div className="text-white font-medium">{match.attendance.toLocaleString()}</div>
                          </div>
                        )}
                      </div>
                      {match.notes && (
                        <div className="mt-4 pt-4 border-t border-white/10">
                          <p className="text-blue-200 text-sm">{match.notes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

              {activeTab === "players" && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">Player Statistics</h2>
                    {players.length > 0 && (
                      <button
                        onClick={handleExportPlayers}
                        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Export CSV
                      </button>
                    )}
                  </div>
                  {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="w-8 h-8 border-4 border-accent-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : players.length === 0 ? (
                <div className="bg-white/5 rounded-lg p-12 text-center">
                  <Users className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">No Players Yet</h3>
                  <p className="text-blue-200">Upload player data to see your roster here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {players.map((player) => (
                    <div key={player.id} className="bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{player.name}</h3>
                          <p className="text-blue-300 text-sm">{player.position}</p>
                        </div>
                        {player.jersey_number && (
                          <div className="bg-accent-500/20 text-accent-300 rounded-full w-10 h-10 flex items-center justify-center font-bold">
                            {player.jersey_number}
                          </div>
                        )}
                      </div>
                      <div className="space-y-2 text-sm">
                        {player.nationality && (
                          <div className="flex justify-between">
                            <span className="text-blue-300">Nationality</span>
                            <span className="text-white">{player.nationality}</span>
                          </div>
                        )}
                        {player.height_cm && (
                          <div className="flex justify-between">
                            <span className="text-blue-300">Height</span>
                            <span className="text-white">{player.height_cm} cm</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-blue-300">Status</span>
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            player.status === 'Active' ? 'bg-green-500/20 text-green-300' :
                            player.status === 'Injured' ? 'bg-red-500/20 text-red-300' :
                            player.status === 'Suspended' ? 'bg-orange-500/20 text-orange-300' :
                            'bg-gray-500/20 text-gray-300'
                          }`}>
                            {player.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "upload" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Upload Data</h2>
              <div className="border-2 border-dashed border-white/30 rounded-lg p-12 text-center">
                <Upload className="w-16 h-16 text-accent-400 mx-auto mb-4" />
                <p className="text-white text-lg mb-2">Upload your match, player, and stats data</p>
                <p className="text-blue-200 mb-4">CSV format supported</p>
                <Link 
                  href="/dashboard/upload"
                  className="inline-block bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 rounded-lg transition-colors"
                >
                  Go to Upload Page
                </Link>
              </div>
            </div>
          )}

              {activeTab === "reports" && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-4">Generate Reports</h2>
                  <p className="text-blue-200 mb-8">Export your performance data in CSV format for external analysis.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Export Matches */}
                    <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-blue-500/20 p-3 rounded-lg">
                          <Activity className="w-6 h-6 text-blue-300" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Match Data</h3>
                          <p className="text-sm text-blue-300">{matches.length} matches</p>
                        </div>
                      </div>
                      <button
                        onClick={handleExportMatches}
                        disabled={matches.length === 0}
                        className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Export CSV
                      </button>
                    </div>

                    {/* Export Players */}
                    <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-purple-500/20 p-3 rounded-lg">
                          <Users className="w-6 h-6 text-purple-300" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Player Data</h3>
                          <p className="text-sm text-purple-300">{players.length} players</p>
                        </div>
                      </div>
                      <button
                        onClick={handleExportPlayers}
                        disabled={players.length === 0}
                        className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Export CSV
                      </button>
                    </div>

                    {/* Export Stats */}
                    <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-orange-500/20 p-3 rounded-lg">
                          <BarChart3 className="w-6 h-6 text-orange-300" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Player Stats</h3>
                          <p className="text-sm text-orange-300">{playerStats.length} records</p>
                        </div>
                      </div>
                      <button
                        onClick={handleExportStats}
                        disabled={playerStats.length === 0}
                        className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Export CSV
                      </button>
                    </div>
                  </div>

                  {matches.length === 0 && players.length === 0 && (
                    <div className="mt-8 bg-white/5 rounded-lg p-8 text-center border border-white/10">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-300">No data available to export. Upload some data first!</p>
                    </div>
                  )}
                </div>
              )}
        </motion.div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}


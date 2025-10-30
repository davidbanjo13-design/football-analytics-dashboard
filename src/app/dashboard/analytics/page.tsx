"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BarChart3, TrendingUp, PieChart as PieChartIcon, Activity, ArrowLeft } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { getMatches } from "@/lib/database";
import type { Match } from "@/lib/database";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function AnalyticsContent() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const matchesData = await getMatches();
        setMatches(matchesData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Prepare data for charts
  const resultsData = [
    { name: "Wins", value: matches.filter(m => m.result === "Win").length, color: "#10b981" },
    { name: "Draws", value: matches.filter(m => m.result === "Draw").length, color: "#f59e0b" },
    { name: "Losses", value: matches.filter(m => m.result === "Loss").length, color: "#ef4444" },
  ].filter(d => d.value > 0);

  const goalsData = matches
    .sort((a, b) => new Date(a.match_date).getTime() - new Date(b.match_date).getTime())
    .map(match => ({
      date: new Date(match.match_date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      scored: match.goals_scored,
      conceded: match.goals_conceded,
      opponent: match.opponent,
    }));

  const monthlyPerformance = matches.reduce((acc, match) => {
    const month = new Date(match.match_date).toLocaleDateString("en-US", { month: "short", year: "numeric" });
    if (!acc[month]) {
      acc[month] = { month, wins: 0, draws: 0, losses: 0 };
    }
    if (match.result === "Win") acc[month].wins++;
    else if (match.result === "Draw") acc[month].draws++;
    else acc[month].losses++;
    return acc;
  }, {} as Record<string, { month: string; wins: number; draws: number; losses: number }>);

  const monthlyData = Object.values(monthlyPerformance);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Performance Analytics</h1>
          <p className="text-slate-400">Visual insights into your match performance</p>
        </motion.div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-accent-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : matches.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-12 text-center"
          >
            <BarChart3 className="w-20 h-20 text-accent-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">No Data to Visualize</h2>
            <p className="text-slate-400 mb-6">Upload some match data to see beautiful charts and insights</p>
            <a
              href="/dashboard/upload"
              className="inline-block bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              Upload Data
            </a>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Results Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 p-3 rounded-lg">
                  <PieChartIcon className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Match Results Distribution</h2>
                  <p className="text-slate-400 text-sm">Breakdown of wins, draws, and losses</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={resultsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {resultsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ color: "#fff" }}
                    iconType="circle"
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Goals Trend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-3 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Goals Trend</h2>
                  <p className="text-slate-400 text-sm">Goals scored vs conceded over time</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={goalsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="date"
                    stroke="#94a3b8"
                    style={{ fontSize: "12px" }}
                  />
                  <YAxis stroke="#94a3b8" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                    labelStyle={{ color: "#10b981" }}
                  />
                  <Legend
                    wrapperStyle={{ color: "#fff" }}
                    iconType="line"
                  />
                  <Line
                    type="monotone"
                    dataKey="scored"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Goals Scored"
                    dot={{ fill: "#10b981", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="conceded"
                    stroke="#ef4444"
                    strokeWidth={2}
                    name="Goals Conceded"
                    dot={{ fill: "#ef4444", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Monthly Performance */}
            {monthlyData.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-3 rounded-lg">
                    <Activity className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Monthly Performance</h2>
                    <p className="text-slate-400 text-sm">Match results by month</p>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      style={{ fontSize: "12px" }}
                    />
                    <YAxis stroke="#94a3b8" style={{ fontSize: "12px" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(15, 23, 42, 0.9)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Legend
                      wrapperStyle={{ color: "#fff" }}
                      iconType="square"
                    />
                    <Bar dataKey="wins" fill="#10b981" name="Wins" />
                    <Bar dataKey="draws" fill="#f59e0b" name="Draws" />
                    <Bar dataKey="losses" fill="#ef4444" name="Losses" />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>
            )}

            {/* Key Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-4"
            >
              <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 rounded-xl p-6">
                <div className="text-green-400 text-sm font-medium mb-2">Total Goals Scored</div>
                <div className="text-4xl font-bold text-white">
                  {matches.reduce((sum, m) => sum + m.goals_scored, 0)}
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-500/10 to-red-600/10 border border-red-500/20 rounded-xl p-6">
                <div className="text-red-400 text-sm font-medium mb-2">Total Goals Conceded</div>
                <div className="text-4xl font-bold text-white">
                  {matches.reduce((sum, m) => sum + m.goals_conceded, 0)}
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-xl p-6">
                <div className="text-blue-400 text-sm font-medium mb-2">Goal Difference</div>
                <div className="text-4xl font-bold text-white">
                  {matches.reduce((sum, m) => sum + (m.goals_scored - m.goals_conceded), 0) > 0 ? "+" : ""}
                  {matches.reduce((sum, m) => sum + (m.goals_scored - m.goals_conceded), 0)}
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-xl p-6">
                <div className="text-purple-400 text-sm font-medium mb-2">Average Goals/Match</div>
                <div className="text-4xl font-bold text-white">
                  {(matches.reduce((sum, m) => sum + m.goals_scored, 0) / matches.length).toFixed(1)}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <ProtectedRoute>
      <AnalyticsContent />
    </ProtectedRoute>
  );
}


"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Mail, Shield, Save, LogOut, ArrowLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { getProfile, updateProfile } from "@/lib/auth";
import Link from "next/link";
import type { Profile } from "@/lib/supabase";

function ProfileContent() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"manager" | "coach" | "analyst" | "player">("analyst");
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    try {
      if (user) {
        const data = await getProfile(user.id);
        setProfile(data);
        setFullName(data.full_name || "");
        setRole(data.role || "analyst");
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      await updateProfile(user.id, {
        full_name: fullName,
        role: role,
      });
      setMessage({ type: "success", text: "Profile updated successfully!" });
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to update profile" });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-accent-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-white hover:text-accent-400 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </Link>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-white hover:text-accent-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-accent-500 p-4 rounded-full">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Profile Settings</h1>
              <p className="text-blue-200">Manage your account information</p>
            </div>
          </div>

          {message.text && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                message.type === "success"
                  ? "bg-green-500/10 border border-green-500/50 text-green-200"
                  : "bg-red-500/10 border border-red-500/50 text-red-200"
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email (read-only) */}
            <div>
              <label className="block text-white mb-2 font-medium flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white/50 cursor-not-allowed"
              />
              <p className="text-blue-200/70 text-xs mt-1">Email cannot be changed</p>
            </div>

            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-white mb-2 font-medium flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200/50 focus:outline-none focus:border-accent-400 transition-colors"
                required
              />
            </div>

            {/* Role */}
            <div>
              <label htmlFor="role" className="block text-white mb-2 font-medium flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Role
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent-400 transition-colors"
              >
                <option value="manager" className="bg-slate-800">Manager</option>
                <option value="coach" className="bg-slate-800">Coach</option>
                <option value="analyst" className="bg-slate-800">Analyst</option>
                <option value="player" className="bg-slate-800">Player</option>
              </select>
              <p className="text-blue-200/70 text-xs mt-1">Select your primary role</p>
            </div>

            {/* Account Info */}
            <div className="bg-white/5 rounded-lg p-4 space-y-2">
              <h3 className="text-white font-semibold mb-2">Account Information</h3>
              <div className="text-sm text-blue-200">
                <p><span className="text-white/70">User ID:</span> {user?.id.slice(0, 8)}...</p>
                <p><span className="text-white/70">Created:</span> {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : "N/A"}</p>
                <p><span className="text-white/70">Last Updated:</span> {profile?.updated_at ? new Date(profile.updated_at).toLocaleDateString() : "N/A"}</p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={saving}
              className="w-full bg-accent-500 hover:bg-accent-600 disabled:bg-accent-500/50 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Changes
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}


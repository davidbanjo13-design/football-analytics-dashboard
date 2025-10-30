"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  BarChart3, 
  Users, 
  Trophy, 
  TrendingUp, 
  Upload, 
  FileText,
  Target,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle,
  Activity
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Advanced Analytics",
      description: "Deep dive into match statistics with interactive charts and real-time insights",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Player Profiles",
      description: "Track individual performance metrics, compare players, and identify top performers",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Match Management",
      description: "Complete match history with goals, assists, formations, and tactical analysis",
      color: "from-green-500 to-green-600",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Performance Trends",
      description: "Monitor progression over time with detailed trend analysis and predictions",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Goal Analytics",
      description: "Analyze scoring patterns, shot accuracy, and conversion rates",
      color: "from-red-500 to-red-600",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Custom Reports",
      description: "Generate professional PDF reports with customizable metrics and branding",
      color: "from-indigo-500 to-indigo-600",
    },
  ];

  const stats = [
    { value: "100+", label: "Data Metrics", icon: <Activity className="w-5 h-5" /> },
    { value: "Real-time", label: "Updates", icon: <Zap className="w-5 h-5" /> },
    { value: "Secure", label: "Data Storage", icon: <Shield className="w-5 h-5" /> },
    { value: "Cloud", label: "Based", icon: <Trophy className="w-5 h-5" /> },
  ];

  const benefits = [
    "Make data-driven tactical decisions",
    "Track player fitness and performance",
    "Identify strengths and weaknesses",
    "Compare team and individual stats",
    "Export professional match reports",
    "Access from any device, anywhere",
  ];

  return (
    <main className="min-h-screen bg-slate-950 overflow-hidden">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-accent-500 to-accent-600 p-2 rounded-lg">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Analytics Pro</span>
            </div>
            <div className="flex gap-3">
              <Link
                href="/auth/login"
                className="text-white hover:text-accent-400 px-4 py-2 rounded-lg transition-colors"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2 rounded-lg transition-colors font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-950 to-green-900/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-8"
            >
              <Zap className="w-4 h-4 text-accent-400" />
              <span className="text-accent-300 text-sm font-medium">Professional Football Analytics</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Transform Your
              <span className="bg-gradient-to-r from-accent-400 to-green-400 bg-clip-text text-transparent"> Match Data</span>
              <br />Into Winning Insights
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              The most advanced football analytics platform trusted by managers, coaches, and analysts worldwide. 
              Make data-driven decisions with real-time insights and comprehensive performance tracking.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/auth/signup"
                className="group bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/40 flex items-center justify-center gap-2"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/dashboard"
                className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all border border-white/10 hover:border-white/20 backdrop-blur-sm"
              >
                View Demo
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent-400" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent-400" />
                <span>Free 14-day trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent-400" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-accent-500/20 to-accent-600/20 rounded-lg mb-3 text-accent-400">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Everything You Need to Win
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Comprehensive tools designed for modern football analysis and performance tracking
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-accent-500/50 transition-all hover:shadow-xl hover:shadow-accent-500/10 cursor-pointer"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-6">
                <Trophy className="w-4 h-4 text-accent-400" />
                <span className="text-accent-300 text-sm font-medium">Why Choose Us</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Elevate Your Game with Data Intelligence
              </h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                Join thousands of football professionals who trust our platform to analyze performance, 
                identify opportunities, and make winning decisions backed by data.
              </p>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-slate-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-accent-500/20 to-blue-500/20 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <div className="text-9xl text-center mb-4">⚽</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-white mb-1">98%</div>
                    <div className="text-sm text-slate-400">Accuracy Rate</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-white mb-1">24/7</div>
                    <div className="text-sm text-slate-400">Availability</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-white mb-1">5K+</div>
                    <div className="text-sm text-slate-400">Users</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-white mb-1">50+</div>
                    <div className="text-sm text-slate-400">Countries</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-500/10 to-blue-500/10"></div>
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-accent-500/10 to-blue-500/10 backdrop-blur-sm border border-white/10 rounded-3xl p-12 md:p-16 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Dominate the Field?
            </h2>
            <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
              Join the winning team. Start your free trial today and experience the power of professional football analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/signup"
                className="group bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-10 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/40 flex items-center justify-center gap-2"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/auth/login"
                className="bg-white/5 hover:bg-white/10 text-white px-10 py-4 rounded-xl text-lg font-semibold transition-all border border-white/10 hover:border-white/20"
              >
                Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/5">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-accent-500 to-accent-600 p-2 rounded-lg">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">Analytics Pro</span>
              </div>
              <p className="text-slate-400 text-sm">
                Professional football analytics platform for the modern game.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/dashboard" className="hover:text-accent-400 transition-colors">Dashboard</Link></li>
                <li><Link href="#" className="hover:text-accent-400 transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-accent-400 transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="#" className="hover:text-accent-400 transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-accent-400 transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-accent-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="#" className="hover:text-accent-400 transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-accent-400 transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-accent-400 transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 text-center text-sm text-slate-400">
            <p>
              © 2025 Analytics Pro. Built with Next.js & Supabase. Website created by{' '}
              <a 
                href="https://dbinnovates.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300 transition-colors font-medium"
              >
                DBinnovates
              </a>
              . All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}


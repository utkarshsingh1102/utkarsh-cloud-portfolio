"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity, ChevronRight, TrendingUp, Award, Users, Video,
  Star, Code, BookOpen, Heart
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { cloudwatchMetrics } from "@/data/portfolio";

const COLORS = ["#ff9900", "#0073bb", "#2ecc71", "#9b59b6", "#e74c3c"];

const timeRanges = ["1h", "3h", "12h", "1d", "3d", "1w", "1m", "3m", "1y"];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-aws-navy border border-aws-border rounded shadow-xl p-3 text-xs">
      <p className="text-aws-text-secondary mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

export default function CloudWatchPage() {
  const [activeRange, setActiveRange] = useState("1y");
  const { stats } = cloudwatchMetrics;

  const statCards = [
    { label: "Projects Completed", value: stats.totalProjects, icon: Code, color: "text-aws-orange", bg: "bg-aws-orange/10 border-aws-orange/20" },
    { label: "Certifications", value: stats.certifications, icon: Award, color: "text-yellow-400", bg: "bg-yellow-900/20 border-yellow-700/20" },
    { label: "Events Organized", value: stats.eventsOrganized, icon: Users, color: "text-blue-400", bg: "bg-blue-900/20 border-blue-700/20" },
    { label: "Videos Edited", value: stats.videosEdited, icon: Video, color: "text-red-400", bg: "bg-red-900/20 border-red-700/20" },
    { label: "GitHub Stars", value: stats.githubStars, icon: Star, color: "text-yellow-400", bg: "bg-yellow-900/20 border-yellow-700/20" },
    { label: "OSS Contributions", value: stats.openSourceContributions, icon: TrendingUp, color: "text-green-400", bg: "bg-green-900/20 border-green-700/20" },
    { label: "Articles Published", value: stats.articlesPublished, icon: BookOpen, color: "text-purple-400", bg: "bg-purple-900/20 border-purple-700/20" },
    { label: "Mentees Guided", value: stats.mentees, icon: Heart, color: "text-pink-400", bg: "bg-pink-900/20 border-pink-700/20" },
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="aws-breadcrumb">
        <a href="/">Home</a>
        <ChevronRight size={12} />
        <span className="text-aws-text">CloudWatch</span>
        <ChevronRight size={12} />
        <span className="text-aws-text">Dashboards</span>
      </div>

      {/* Header */}
      <div className="section-header">
        <div className="flex items-center gap-3">
          <Activity size={22} className="text-red-400" />
          <div>
            <h1 className="section-title">CloudWatch Dashboard</h1>
            <p className="text-aws-text-muted text-xs">Portfolio metrics · Live</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-aws-card border border-aws-border rounded p-1">
          {timeRanges.map((r) => (
            <button
              key={r}
              onClick={() => setActiveRange(r)}
              className={`px-2.5 py-1 rounded text-xs transition-colors ${
                activeRange === r
                  ? "bg-aws-orange text-aws-dark font-semibold"
                  : "text-aws-text-secondary hover:text-aws-text"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statCards.map(({ label, value, icon: Icon, color, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`aws-card p-4 border ${bg}`}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon size={16} className={color} />
              <TrendingUp size={12} className="text-green-400" />
            </div>
            <p className={`text-2xl font-bold ${color}`}>{value}+</p>
            <p className="text-aws-text-muted text-xs mt-1">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Projects over time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="aws-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-aws-text">Projects Completed</h3>
            <span className="text-xs text-aws-text-muted">per month · 2024</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={cloudwatchMetrics.projectsCompleted}>
              <defs>
                <linearGradient id="projectsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff9900" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ff9900" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
              <XAxis dataKey="month" tick={{ fill: "#8c8c8c", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#8c8c8c", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" name="Projects" stroke="#ff9900" strokeWidth={2} fill="url(#projectsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* GitHub commits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="aws-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-aws-text">GitHub Commits</h3>
            <span className="text-xs text-aws-text-muted">per month · 2024</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={cloudwatchMetrics.githubActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
              <XAxis dataKey="month" tick={{ fill: "#8c8c8c", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#8c8c8c", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="commits" name="Commits" fill="#0073bb" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="aws-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-aws-text">Events Organized</h3>
            <span className="text-xs text-aws-text-muted">2024</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={cloudwatchMetrics.eventsOrganized}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
              <XAxis dataKey="month" tick={{ fill: "#8c8c8c", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#8c8c8c", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="events" name="Events" stroke="#2ecc71" strokeWidth={2} dot={{ fill: "#2ecc71", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Skills distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="aws-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-aws-text">Skills Distribution</h3>
            <span className="text-xs text-aws-text-muted">by domain</span>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={160}>
              <PieChart>
                <Pie
                  data={cloudwatchMetrics.skillsDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {cloudwatchMetrics.skillsDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-1.5">
              {cloudwatchMetrics.skillsDistribution.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-aws-text-secondary flex-1">{item.name}</span>
                  <span className="text-aws-text font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="aws-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-aws-text">Certifications</h3>
            <span className="text-xs text-green-400">8 total</span>
          </div>
          <div className="space-y-2.5 max-h-[200px] overflow-y-auto">
            {cloudwatchMetrics.certifications.map((cert) => (
              <div key={cert.name} className="flex items-center gap-2">
                <Award size={12} className="text-yellow-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-aws-text text-xs font-medium truncate">{cert.name}</p>
                  <p className="text-aws-text-muted text-xs">{cert.date}</p>
                </div>
                <span className="text-aws-orange font-semibold text-xs">{cert.score}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Alarms / Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="aws-card overflow-hidden"
      >
        <div className="px-5 py-3 border-b border-aws-border bg-aws-navy flex items-center gap-2">
          <Activity size={14} className="text-green-400" />
          <h3 className="font-medium text-aws-text text-sm">Alarms & Achievements</h3>
          <span className="ml-auto text-xs text-green-400">All Clear</span>
        </div>
        <div className="divide-y divide-aws-border">
          {[
            { name: "AWS Certifications Goal", state: "OK", value: "8/8 completed", color: "text-green-400" },
            { name: "Projects Shipped Q4 2024", state: "OK", value: "6 projects", color: "text-green-400" },
            { name: "GitHub Contribution Streak", state: "OK", value: "140 commits peak", color: "text-green-400" },
            { name: "Community Events Target", state: "EXCEEDED", value: "27/20 events", color: "text-aws-orange" },
            { name: "Open Source Contributions", state: "OK", value: "85 PRs merged", color: "text-green-400" },
          ].map((alarm) => (
            <div key={alarm.name} className="flex items-center justify-between px-5 py-3 hover:bg-aws-sidebar-hover transition-colors">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${alarm.state === "OK" ? "bg-green-400" : "bg-aws-orange animate-pulse"}`} />
                <span className="text-aws-text text-sm">{alarm.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-aws-text-muted text-xs">{alarm.value}</span>
                <span className={`text-xs font-medium ${alarm.color}`}>{alarm.state}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

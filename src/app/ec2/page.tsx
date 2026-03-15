"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Server, RefreshCw, Plus, Search, Filter, X,
  ExternalLink, Github, ChevronRight, Cpu, Globe, Tag, Calendar
} from "lucide-react";
import { projects } from "@/data/portfolio";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    running: "badge-running",
    stopped: "badge-stopped",
    pending: "badge-pending",
  };
  const dots: Record<string, string> = {
    running: "bg-green-400 animate-pulse",
    stopped: "bg-red-400",
    pending: "bg-yellow-400 animate-pulse",
  };
  return (
    <span className={map[status] || "badge-active"}>
      <span className={`status-dot ${dots[status] || "bg-blue-400"}`} />
      {status}
    </span>
  );
}

export default function EC2Page() {
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState<(typeof projects)[0] | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const filtered = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.techStack.toLowerCase().includes(search.toLowerCase()) ||
      p.region.includes(search)
  );

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  };

  return (
    <div className="p-6 space-y-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="aws-breadcrumb">
        <a href="/">Home</a>
        <ChevronRight size={12} />
        <span className="text-aws-text">EC2</span>
        <ChevronRight size={12} />
        <span className="text-aws-text">Instances</span>
      </div>

      {/* Page header */}
      <div className="section-header">
        <div className="flex items-center gap-3">
          <Server size={22} className="text-aws-orange" />
          <div>
            <h1 className="section-title">Instances</h1>
            <p className="text-aws-text-muted text-xs">
              {projects.length} instances | {projects.filter((p) => p.status === "running").length} running
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={handleRefresh} className="aws-btn-secondary flex items-center gap-1.5">
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            {loading ? "Refreshing..." : "Refresh"}
          </button>
          <button className="aws-btn-primary flex items-center gap-1.5">
            <Plus size={13} />
            Launch Instance
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="aws-card p-3 flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-aws-text-muted" />
          <input
            type="text"
            placeholder="Search instances..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="aws-input pl-8"
          />
        </div>
        <button className="aws-btn-secondary flex items-center gap-1.5">
          <Filter size={13} />
          Add filter
        </button>
        {selected.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-aws-text-secondary">{selected.length} selected</span>
            <button className="aws-btn-secondary text-xs px-2 py-1">Instance State ▾</button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="aws-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="aws-table">
            <thead>
              <tr>
                <th className="w-10">
                  <input
                    type="checkbox"
                    className="accent-aws-orange"
                    onChange={(e) => setSelected(e.target.checked ? projects.map((p) => p.id) : [])}
                  />
                </th>
                <th>Instance Name</th>
                <th className="hidden sm:table-cell">Tech Stack</th>
                <th>Status</th>
                <th className="hidden md:table-cell">Region</th>
                <th className="hidden lg:table-cell">Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((project) => (
                <motion.tr
                  key={project.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`border-b border-aws-border hover:bg-aws-sidebar-hover cursor-pointer transition-colors ${
                    selected.includes(project.id) ? "bg-aws-blue/5" : ""
                  }`}
                  onClick={() => setDetail(project)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="accent-aws-orange"
                      checked={selected.includes(project.id)}
                      onChange={() => toggleSelect(project.id)}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span className="aws-link font-medium">{project.name}</span>
                    <p className="text-aws-text-muted text-xs font-mono mt-0.5">{project.id}</p>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className="text-aws-text-secondary text-xs">{project.techStack}</span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={project.status} />
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-aws-text-secondary text-xs font-mono">{project.region}</span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-aws-text-secondary text-xs">{project.type}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetail(project);
                      }}
                      className="aws-link text-xs"
                    >
                      Details
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-aws-text-muted">
            <Server size={32} className="mx-auto mb-3 opacity-30" />
            <p>No instances match your filter</p>
          </div>
        )}
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {detail && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setDetail(null)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-full max-w-2xl bg-aws-sidebar border-l border-aws-border z-50 overflow-y-auto"
            >
              {/* Detail header */}
              <div className="sticky top-0 bg-aws-navy border-b border-aws-border p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Server size={18} className="text-aws-orange" />
                  <div>
                    <h2 className="font-semibold text-aws-text">{detail.name}</h2>
                    <p className="text-aws-text-muted text-xs font-mono">{detail.id}</p>
                  </div>
                </div>
                <button onClick={() => setDetail(null)} className="p-1.5 hover:bg-aws-sidebar-hover rounded">
                  <X size={16} className="text-aws-text-secondary" />
                </button>
              </div>

              <div className="p-5 space-y-5">
                {/* Status + actions */}
                <div className="flex items-center gap-3 flex-wrap">
                  <StatusBadge status={detail.status} />
                  {detail.liveUrl && (
                    <a
                      href={`https://${detail.liveUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aws-btn-primary flex items-center gap-1.5 text-xs"
                    >
                      <ExternalLink size={12} />
                      Live Demo
                    </a>
                  )}
                  {detail.github && (
                    <a
                      href={`https://${detail.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aws-btn-secondary flex items-center gap-1.5 text-xs"
                    >
                      <Github size={12} />
                      GitHub
                    </a>
                  )}
                </div>

                {/* Description */}
                <div className="aws-panel">
                  <h3 className="text-sm font-medium text-aws-text-secondary mb-2 uppercase tracking-wider">Description</h3>
                  <p className="text-aws-text text-sm leading-relaxed">{detail.description}</p>
                </div>

                {/* Instance details */}
                <div className="aws-panel">
                  <h3 className="text-sm font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Instance Details</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {[
                      { icon: Cpu, label: "Instance Type", value: detail.type },
                      { icon: Globe, label: "Region", value: detail.region },
                      { icon: Calendar, label: "Launch Time", value: detail.launchTime },
                      { icon: Server, label: "Tech Stack", value: detail.techStack },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label}>
                        <div className="flex items-center gap-1.5 mb-1">
                          <Icon size={12} className="text-aws-text-muted" />
                          <span className="text-aws-text-muted text-xs">{label}</span>
                        </div>
                        <p className="text-aws-text text-sm">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="aws-panel">
                  <h3 className="text-sm font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Key Features</h3>
                  <ul className="space-y-2">
                    {detail.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-aws-text">
                        <span className="text-aws-orange mt-0.5 flex-shrink-0">▸</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics */}
                <div className="aws-panel">
                  <h3 className="text-sm font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Metrics</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(detail.metrics).map(([k, v]) => (
                      <div key={k} className="bg-aws-dark rounded p-3 text-center">
                        <p className="text-aws-orange font-bold text-lg">{v}</p>
                        <p className="text-aws-text-muted text-xs mt-1 capitalize">{k.replace(/([A-Z])/g, " $1")}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="aws-panel">
                  <h3 className="text-sm font-medium text-aws-text-secondary mb-3 uppercase tracking-wider flex items-center gap-1.5">
                    <Tag size={12} /> Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {detail.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-aws-blue/10 border border-aws-blue/30 text-aws-blue text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

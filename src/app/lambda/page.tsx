"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ChevronRight, X, Code, Clock, Cpu, TrendingUp, Tag, Play } from "lucide-react";
import { lambdaFunctions } from "@/data/portfolio";

export default function LambdaPage() {
  const [detail, setDetail] = useState<(typeof lambdaFunctions)[0] | null>(null);

  return (
    <div className="p-6 space-y-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="aws-breadcrumb">
        <a href="/">Home</a>
        <ChevronRight size={12} />
        <span className="text-aws-text">Lambda</span>
        <ChevronRight size={12} />
        <span className="text-aws-text">Functions</span>
      </div>

      {/* Header */}
      <div className="section-header">
        <div className="flex items-center gap-3">
          <Zap size={22} className="text-yellow-400" />
          <div>
            <h1 className="section-title">Lambda Functions</h1>
            <p className="text-aws-text-muted text-xs">
              {lambdaFunctions.length} functions · {lambdaFunctions.filter((f) => f.status === "Active").length} active
            </p>
          </div>
        </div>
        <button className="aws-btn-primary flex items-center gap-1.5">
          <Zap size={13} />
          Create function
        </button>
      </div>

      {/* Function cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {lambdaFunctions.map((fn, i) => (
          <motion.div
            key={fn.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="aws-card p-4 hover:border-aws-border-light transition-all cursor-pointer group"
            onClick={() => setDetail(fn)}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-yellow-900/30 border border-yellow-700/30 flex items-center justify-center">
                  <Zap size={14} className="text-yellow-400" />
                </div>
                <div>
                  <h3 className="font-medium text-aws-text group-hover:text-aws-orange transition-colors text-sm">
                    {fn.name}
                  </h3>
                  <p className="text-aws-text-muted text-xs">{fn.runtime}</p>
                </div>
              </div>
              <span className={fn.status === "Active" ? "badge-running" : "badge-stopped"}>
                <span className={`status-dot ${fn.status === "Active" ? "bg-green-400 animate-pulse" : "bg-red-400"}`} />
                {fn.status}
              </span>
            </div>

            {/* Description */}
            <p className="text-aws-text-secondary text-xs leading-relaxed line-clamp-2 mb-3">
              {fn.description}
            </p>

            {/* Metrics row */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { icon: TrendingUp, label: "Invocations", value: fn.invocations },
                { icon: Clock, label: "Avg Duration", value: fn.avgDuration },
                { icon: TrendingUp, label: "Error Rate", value: fn.errorRate },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-aws-dark rounded p-2 text-center">
                  <p className="text-aws-orange font-semibold text-sm">{value}</p>
                  <p className="text-aws-text-muted text-xs mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Config */}
            <div className="flex items-center gap-3 text-xs text-aws-text-muted">
              <span className="flex items-center gap-1">
                <Cpu size={11} />
                {fn.memory} MB
              </span>
              <span className="flex items-center gap-1">
                <Clock size={11} />
                {fn.timeout}s timeout
              </span>
            </div>

            {/* Triggers */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {fn.triggers.map((t) => (
                <span key={t} className="text-xs px-1.5 py-0.5 bg-aws-blue/10 border border-aws-blue/20 text-aws-blue rounded">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail panel */}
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
              <div className="sticky top-0 bg-aws-navy border-b border-aws-border p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Zap size={18} className="text-yellow-400" />
                  <div>
                    <h2 className="font-semibold text-aws-text">{detail.name}</h2>
                    <p className="text-aws-text-muted text-xs">{detail.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="aws-btn-primary flex items-center gap-1.5 text-xs">
                    <Play size={11} /> Test
                  </button>
                  <button onClick={() => setDetail(null)} className="p-1.5 hover:bg-aws-sidebar-hover rounded">
                    <X size={16} className="text-aws-text-secondary" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* Description */}
                <div className="aws-panel">
                  <h3 className="text-xs font-medium text-aws-text-secondary mb-2 uppercase tracking-wider">Description</h3>
                  <p className="text-aws-text text-sm leading-relaxed">{detail.description}</p>
                </div>

                {/* Config */}
                <div className="aws-panel">
                  <h3 className="text-xs font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Configuration</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {[
                      ["Runtime", detail.runtime],
                      ["Handler", detail.handler],
                      ["Memory", `${detail.memory} MB`],
                      ["Timeout", `${detail.timeout}s`],
                      ["Last Modified", detail.lastModified],
                      ["Status", detail.status],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <p className="text-aws-text-muted text-xs mb-0.5">{k}</p>
                        <p className="text-aws-text font-mono text-sm">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="aws-panel">
                  <h3 className="text-xs font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Performance Metrics</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      ["Invocations", detail.invocations],
                      ["Error Rate", detail.errorRate],
                      ["Avg Duration", detail.avgDuration],
                    ].map(([k, v]) => (
                      <div key={k} className="bg-aws-dark rounded p-3 text-center">
                        <p className="text-aws-orange font-bold text-xl">{v}</p>
                        <p className="text-aws-text-muted text-xs mt-1">{k}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Triggers */}
                <div className="aws-panel">
                  <h3 className="text-xs font-medium text-aws-text-secondary mb-3 uppercase tracking-wider flex items-center gap-1.5">
                    <Tag size={12} /> Triggers
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {detail.triggers.map((t) => (
                      <span key={t} className="px-3 py-1.5 bg-aws-blue/10 border border-aws-blue/30 text-aws-blue text-sm rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Code preview */}
                <div className="aws-panel">
                  <h3 className="text-xs font-medium text-aws-text-secondary mb-3 uppercase tracking-wider flex items-center gap-1.5">
                    <Code size={12} /> Code Preview
                  </h3>
                  <pre className="bg-aws-dark rounded-lg p-4 text-xs font-mono text-green-300 overflow-x-auto border border-aws-border leading-relaxed">
                    {detail.code}
                  </pre>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

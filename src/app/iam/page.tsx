"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ChevronRight, ChevronDown, Users, Key, User, X, Check } from "lucide-react";
import { skills } from "@/data/portfolio";

const levelColors: Record<string, string> = {
  Expert: "text-aws-orange border-aws-orange/30 bg-aws-orange/10",
  Advanced: "text-blue-400 border-blue-700/30 bg-blue-900/10",
  Intermediate: "text-green-400 border-green-700/30 bg-green-900/10",
  Full: "text-aws-orange border-aws-orange/30 bg-aws-orange/10",
};

export default function IAMPage() {
  const [activeTab, setActiveTab] = useState<"roles" | "groups">("roles");
  const [expandedRole, setExpandedRole] = useState<string | null>(skills.roles[0].id);
  const [selectedRole, setSelectedRole] = useState<(typeof skills.roles)[0] | null>(null);

  return (
    <div className="p-6 space-y-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="aws-breadcrumb">
        <a href="/">Home</a>
        <ChevronRight size={12} />
        <span className="text-aws-text">IAM</span>
        <ChevronRight size={12} />
        <span className="text-aws-text">{activeTab === "roles" ? "Roles" : "Groups"}</span>
      </div>

      {/* Header */}
      <div className="section-header">
        <div className="flex items-center gap-3">
          <Shield size={22} className="text-red-400" />
          <div>
            <h1 className="section-title">Identity & Access Management</h1>
            <p className="text-aws-text-muted text-xs">Technical skills as roles and permission policies</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-aws-border flex gap-0">
        {[
          { id: "roles", label: "Roles", icon: User, count: skills.roles.length },
          { id: "groups", label: "Skill Groups", icon: Users, count: skills.groups.length },
        ].map(({ id, label, icon: Icon, count }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as "roles" | "groups")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
              activeTab === id
                ? "border-aws-orange text-aws-orange"
                : "border-transparent text-aws-text-secondary hover:text-aws-text"
            }`}
          >
            <Icon size={14} />
            {label}
            <span className="text-xs bg-aws-border px-1.5 py-0.5 rounded-full">{count}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "roles" ? (
          <motion.div
            key="roles"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 xl:grid-cols-2 gap-4"
          >
            {/* Roles list */}
            <div className="space-y-3">
              {skills.roles.map((role, i) => (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`aws-card overflow-hidden transition-all ${selectedRole?.id === role.id ? "border-aws-orange/50" : ""}`}
                >
                  {/* Role header */}
                  <button
                    className="w-full flex items-center justify-between p-4 hover:bg-aws-sidebar-hover transition-colors"
                    onClick={() => {
                      setExpandedRole(expandedRole === role.id ? null : role.id);
                      setSelectedRole(role);
                    }}
                  >
                    <div className="flex items-center gap-3 text-left">
                      <div className="w-9 h-9 rounded-lg bg-red-900/20 border border-red-700/20 flex items-center justify-center">
                        <Shield size={16} className="text-red-400" />
                      </div>
                      <div>
                        <p className="font-medium text-aws-text text-sm">{role.name}</p>
                        <p className="text-aws-text-muted text-xs">{role.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-aws-text-muted hidden sm:block">{role.permissions.length} permissions</span>
                      <ChevronDown
                        size={14}
                        className={`text-aws-text-secondary transition-transform ${expandedRole === role.id ? "rotate-180" : ""}`}
                      />
                    </div>
                  </button>

                  {/* Expanded permissions */}
                  <AnimatePresence>
                    {expandedRole === role.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-aws-border px-4 py-3">
                          <p className="text-aws-text-secondary text-xs mb-3">{role.description}</p>
                          {/* Trust policy */}
                          <div className="mb-3">
                            <p className="text-xs text-aws-text-muted mb-1.5">Trust policy</p>
                            <div className="flex flex-wrap gap-1.5">
                              {role.trustPolicy.map((t) => (
                                <span key={t} className="text-xs px-2 py-0.5 border border-aws-border-light rounded text-aws-text-secondary">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                          {/* Permissions */}
                          <div className="flex flex-wrap gap-1.5">
                            {role.permissions.map((p) => (
                              <span
                                key={p.name}
                                className={`text-xs px-2 py-0.5 rounded border font-mono ${levelColors[p.level] || "text-aws-text-secondary border-aws-border"}`}
                              >
                                {p.name}
                              </span>
                            ))}
                          </div>
                          <button
                            onClick={() => setSelectedRole(role)}
                            className="mt-3 aws-link text-xs"
                          >
                            View full policy →
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            {/* Detail panel */}
            <AnimatePresence>
              {selectedRole && (
                <motion.div
                  key={selectedRole.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="aws-card p-5 h-fit sticky top-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield size={16} className="text-red-400" />
                      <h3 className="font-semibold text-aws-text">{selectedRole.name}</h3>
                    </div>
                    <button onClick={() => setSelectedRole(null)}>
                      <X size={14} className="text-aws-text-muted hover:text-aws-text" />
                    </button>
                  </div>

                  <div className="space-y-1 text-xs">
                    {[
                      ["Role Type", selectedRole.type],
                      ["Created", selectedRole.createdAt],
                      ["Last Used", selectedRole.lastUsed],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between py-1 border-b border-aws-border/50">
                        <span className="text-aws-text-muted">{k}</span>
                        <span className="text-aws-text font-mono">{v}</span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="text-xs text-aws-text-muted mb-2 uppercase tracking-wider">Attached Policies</p>
                    <div className="space-y-2">
                      {selectedRole.permissions.map((p) => (
                        <div key={p.name} className="flex items-center justify-between p-2 bg-aws-dark rounded border border-aws-border/50">
                          <div className="flex items-center gap-2">
                            <Key size={11} className="text-aws-text-muted" />
                            <span className="text-aws-text text-xs font-mono">{p.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-aws-text-muted text-xs">{p.category}</span>
                            <span className={`text-xs px-1.5 py-0.5 rounded border ${levelColors[p.level] || ""}`}>
                              {p.level}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="groups"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {skills.groups.map((group, i) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06 }}
                className="aws-card p-4"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Users size={14} className="text-aws-blue" />
                  <h3 className="font-medium text-aws-text text-sm">{group.name}</h3>
                  <span className="ml-auto text-xs text-aws-text-muted">{group.skills.length} skills</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-1 text-xs px-2 py-1 bg-aws-dark border border-aws-border rounded text-aws-text-secondary hover:border-aws-orange/40 hover:text-aws-text transition-colors"
                    >
                      <Check size={9} className="text-green-400" />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

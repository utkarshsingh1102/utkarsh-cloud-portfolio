"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Network, ChevronRight, Server, Database, Zap, Globe,
  Shield, Cloud, Box, GitBranch
} from "lucide-react";
import { vpcArchitectures } from "@/data/portfolio";

type ComponentType = "ec2" | "rds" | "lambda" | "s3" | "elasticache" | "igw" | "alb" | "apigw" | "cloudfront" | "dynamodb" | "sqs" | "default";

const componentConfig: Record<ComponentType, { icon: React.FC<{ size: number; className: string }>, color: string, bg: string }> = {
  ec2: { icon: (p) => <Server {...p} />, color: "text-aws-orange", bg: "bg-aws-orange/10 border-aws-orange/30" },
  rds: { icon: (p) => <Database {...p} />, color: "text-blue-400", bg: "bg-blue-900/20 border-blue-700/30" },
  lambda: { icon: (p) => <Zap {...p} />, color: "text-yellow-400", bg: "bg-yellow-900/20 border-yellow-700/30" },
  s3: { icon: (p) => <Box {...p} />, color: "text-green-400", bg: "bg-green-900/20 border-green-700/30" },
  elasticache: { icon: (p) => <Database {...p} />, color: "text-purple-400", bg: "bg-purple-900/20 border-purple-700/30" },
  igw: { icon: (p) => <Globe {...p} />, color: "text-sky-400", bg: "bg-sky-900/20 border-sky-700/30" },
  alb: { icon: (p) => <GitBranch {...p} />, color: "text-pink-400", bg: "bg-pink-900/20 border-pink-700/30" },
  apigw: { icon: (p) => <Shield {...p} />, color: "text-indigo-400", bg: "bg-indigo-900/20 border-indigo-700/30" },
  cloudfront: { icon: (p) => <Cloud {...p} />, color: "text-cyan-400", bg: "bg-cyan-900/20 border-cyan-700/30" },
  dynamodb: { icon: (p) => <Database {...p} />, color: "text-orange-400", bg: "bg-orange-900/20 border-orange-700/30" },
  sqs: { icon: (p) => <Box {...p} />, color: "text-teal-400", bg: "bg-teal-900/20 border-teal-700/30" },
  default: { icon: (p) => <Box {...p} />, color: "text-aws-text-secondary", bg: "bg-aws-card border-aws-border" },
};

function ArchitectureDiagram({ vpc }: { vpc: typeof vpcArchitectures[0] }) {
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);

  return (
    <div className="relative w-full overflow-auto">
      <svg
        viewBox="0 0 800 540"
        className="w-full"
        style={{ minHeight: 400 }}
      >
        {/* VPC boundary */}
        <rect x="20" y="10" width="760" height="510" rx="12" fill="none" stroke="#2d3748" strokeWidth="2" strokeDasharray="8,4" />
        <text x="35" y="35" fill="#5c6670" fontSize="12" fontFamily="monospace">
          VPC: {vpc.cidr}
        </text>

        {/* Public subnet shading */}
        <rect x="40" y="50" width="720" height="170" rx="8" fill="#0073bb08" stroke="#0073bb20" strokeWidth="1" />
        <text x="55" y="72" fill="#0073bb60" fontSize="11" fontFamily="monospace">Public Subnets</text>

        {/* Private subnet shading */}
        <rect x="40" y="240" width="720" height="160" rx="8" fill="#2ecc7108" stroke="#2ecc7120" strokeWidth="1" />
        <text x="55" y="262" fill="#2ecc7160" fontSize="11" fontFamily="monospace">Private Subnets</text>

        {/* DB subnet shading */}
        <rect x="40" y="420" width="720" height="80" rx="8" fill="#9b59b608" stroke="#9b59b620" strokeWidth="1" />
        <text x="55" y="442" fill="#9b59b660" fontSize="11" fontFamily="monospace">DB Subnets</text>

        {/* Connection lines */}
        {vpc.connections.map((conn, i) => {
          const from = vpc.components.find((c) => c.id === conn.from);
          const to = vpc.components.find((c) => c.id === conn.to);
          if (!from || !to) return null;
          const fx = from.x + 50;
          const fy = from.y + 25;
          const tx = to.x + 50;
          const ty = to.y + 25;
          return (
            <line
              key={i}
              x1={fx} y1={fy}
              x2={tx} y2={ty}
              stroke="#3d4f63"
              strokeWidth="1.5"
              strokeDasharray="4,3"
              markerEnd="url(#arrow)"
            />
          );
        })}

        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#3d4f63" />
          </marker>
        </defs>

        {/* Component nodes */}
        {vpc.components.map((comp) => {
          const config = componentConfig[(comp.type as ComponentType)] || componentConfig.default;
          const isHovered = hoveredComponent === comp.id;
          return (
            <g
              key={comp.id}
              transform={`translate(${comp.x}, ${comp.y})`}
              onMouseEnter={() => setHoveredComponent(comp.id)}
              onMouseLeave={() => setHoveredComponent(null)}
              style={{ cursor: "pointer" }}
            >
              {/* Card background */}
              <rect
                x="0" y="0" width="100" height="50" rx="6"
                fill={isHovered ? "#1a2332" : "#16191f"}
                stroke={isHovered ? "#ff9900" : "#2d3748"}
                strokeWidth={isHovered ? 1.5 : 1}
              />
              {/* Icon area */}
              <rect x="4" y="4" width="20" height="20" rx="4" fill="#0d1419" />
              {/* Label */}
              <text
                x="50" y="20"
                fill={isHovered ? "#ff9900" : "#d5d5d5"}
                fontSize="9"
                fontFamily="monospace"
                textAnchor="middle"
                fontWeight={isHovered ? "bold" : "normal"}
              >
                {comp.type.toUpperCase()}
              </text>
              <text
                x="50" y="38"
                fill="#8c8c8c"
                fontSize="8"
                fontFamily="monospace"
                textAnchor="middle"
              >
                {comp.label.length > 14 ? comp.label.slice(0, 12) + "…" : comp.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function VPCPage() {
  const [activeVpc, setActiveVpc] = useState(vpcArchitectures[0]);

  return (
    <div className="p-6 space-y-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="aws-breadcrumb">
        <a href="/">Home</a>
        <ChevronRight size={12} />
        <span className="text-aws-text">VPC</span>
        <ChevronRight size={12} />
        <span className="text-aws-text">Your VPCs</span>
      </div>

      {/* Header */}
      <div className="section-header">
        <div className="flex items-center gap-3">
          <Network size={22} className="text-purple-400" />
          <div>
            <h1 className="section-title">Virtual Private Cloud</h1>
            <p className="text-aws-text-muted text-xs">System architecture diagrams · {vpcArchitectures.length} VPCs</p>
          </div>
        </div>
      </div>

      {/* VPC selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {vpcArchitectures.map((vpc) => (
          <button
            key={vpc.id}
            onClick={() => setActiveVpc(vpc)}
            className={`aws-card p-4 text-left transition-all hover:border-aws-border-light ${
              activeVpc.id === vpc.id ? "border-aws-orange/50 bg-aws-orange/5" : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <Network size={16} className={activeVpc.id === vpc.id ? "text-aws-orange" : "text-purple-400"} />
              <span className={`font-medium text-sm ${activeVpc.id === vpc.id ? "text-aws-orange" : "text-aws-text"}`}>
                {vpc.name}
              </span>
            </div>
            <p className="text-aws-text-muted text-xs">{vpc.description}</p>
            <div className="flex items-center gap-4 mt-2 text-xs text-aws-text-secondary">
              <span className="font-mono">{vpc.cidr}</span>
              <span>{vpc.region}</span>
              <span>{vpc.components.length} components</span>
            </div>
          </button>
        ))}
      </div>

      {/* Architecture diagram */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeVpc.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-4"
        >
          <div className="aws-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-aws-text">{activeVpc.name}</h2>
              <span className="text-xs text-aws-text-muted font-mono">{activeVpc.cidr}</span>
            </div>
            <ArchitectureDiagram vpc={activeVpc} />
          </div>

          {/* Subnet table */}
          <div className="aws-card overflow-hidden">
            <div className="px-4 py-3 border-b border-aws-border bg-aws-navy">
              <h3 className="text-sm font-medium text-aws-text">Subnets</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="aws-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>CIDR</th>
                    <th>Type</th>
                    <th>Availability Zone</th>
                  </tr>
                </thead>
                <tbody>
                  {activeVpc.subnets.map((subnet, i) => (
                    <tr key={i} className="border-b border-aws-border hover:bg-aws-sidebar-hover">
                      <td className="px-4 py-2.5 text-aws-text text-sm">{subnet.name}</td>
                      <td className="px-4 py-2.5 text-aws-text font-mono text-xs">{subnet.cidr}</td>
                      <td className="px-4 py-2.5">
                        <span className={subnet.type === "public" ? "badge-running" : "badge-active"}>
                          <span className={`status-dot ${subnet.type === "public" ? "bg-green-400" : "bg-blue-400"}`} />
                          {subnet.type}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-aws-text-secondary text-xs font-mono">{subnet.az}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Component legend */}
          <div className="aws-card p-4">
            <h3 className="text-sm font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Components</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
              {activeVpc.components.map((comp) => {
                const config = componentConfig[(comp.type as ComponentType)] || componentConfig.default;
                const Icon = config.icon;
                return (
                  <div key={comp.id} className={`flex items-center gap-2 p-2 rounded border ${config.bg}`}>
                    <Icon size={12} className={config.color} />
                    <span className={`text-xs font-mono ${config.color}`}>{comp.type.toUpperCase()}</span>
                    <span className="text-xs text-aws-text-muted truncate">{comp.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

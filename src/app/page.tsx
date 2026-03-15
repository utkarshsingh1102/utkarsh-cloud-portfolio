"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Server, Database, Zap, Activity, Shield, Terminal, Network,
  ExternalLink, GitBranch, Award, Users, Play
} from "lucide-react";
import { personalInfo, cloudwatchMetrics } from "@/data/portfolio";

const services = [
  {
    href: "/ec2",
    name: "EC2",
    fullName: "Elastic Compute Cloud",
    icon: Server,
    color: "#ff9900",
    description: "My projects running as cloud instances. View details, tech stacks, and live demos.",
    stat: "6 Instances",
    statColor: "text-green-400",
  },
  {
    href: "/s3",
    name: "S3",
    fullName: "Simple Storage Service",
    icon: Database,
    color: "#3a9d46",
    description: "Portfolio assets organized as buckets — projects, certifications, articles, and media.",
    stat: "5 Buckets",
    statColor: "text-green-400",
  },
  {
    href: "/lambda",
    name: "Lambda",
    fullName: "Serverless Functions",
    icon: Zap,
    color: "#e8a100",
    description: "Automation scripts, backend tools, and utilities I've built and deployed.",
    stat: "6 Functions",
    statColor: "text-blue-400",
  },
  {
    href: "/cloudwatch",
    name: "CloudWatch",
    fullName: "Monitoring & Analytics",
    icon: Activity,
    color: "#c7131f",
    description: "Live metrics: projects shipped, certifications earned, events organized.",
    stat: "12 Metrics",
    statColor: "text-aws-orange",
  },
  {
    href: "/iam",
    name: "IAM",
    fullName: "Identity & Access Management",
    icon: Shield,
    color: "#dd344c",
    description: "My technical skills as roles and permission sets, organized by domain.",
    stat: "5 Roles",
    statColor: "text-red-400",
  },
  {
    href: "/cloudshell",
    name: "CloudShell",
    fullName: "Interactive Terminal",
    icon: Terminal,
    color: "#00a1c9",
    description: "Open a terminal and run commands: help, whoami, projects, skills, contact.",
    stat: "Ready",
    statColor: "text-green-400",
  },
  {
    href: "/vpc",
    name: "VPC",
    fullName: "Virtual Private Cloud",
    icon: Network,
    color: "#8a5ea8",
    description: "Architecture diagrams for my production systems and infrastructure designs.",
    stat: "2 VPCs",
    statColor: "text-purple-400",
  },
];

const stats = [
  { label: "Projects Shipped", value: "6+", icon: GitBranch, color: "text-aws-orange" },
  { label: "Certifications", value: "8", icon: Award, color: "text-yellow-400" },
  { label: "Events Organized", value: "27", icon: Users, color: "text-blue-400" },
  { label: "Videos Edited", value: "34", icon: Play, color: "text-red-400" },
];

export default function Home() {
  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-xl border border-aws-border bg-gradient-to-br from-aws-navy via-aws-card to-aws-dark p-8"
      >
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(#ff9900 1px, transparent 1px), linear-gradient(90deg, #ff9900 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono text-aws-orange bg-aws-orange/10 border border-aws-orange/30 px-2 py-0.5 rounded">
                AWS Console v1.0
              </span>
              <span className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                All Systems Operational
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2 text-glow-orange" style={{fontFamily: "Archivo, sans-serif"}}>
              {personalInfo.name}
            </h1>
            <p className="text-aws-orange font-semibold mb-3 tracking-wide">{personalInfo.title}</p>
            <p className="text-aws-text-secondary max-w-xl text-sm leading-relaxed">
              {personalInfo.bio}
            </p>
            <div className="flex items-center gap-3 mt-4 flex-wrap">
              <Link href="/cloudshell" className="aws-btn-primary flex items-center gap-2">
                <Terminal size={14} />
                Open CloudShell
              </Link>
              <Link href="/ec2" className="aws-btn-secondary flex items-center gap-2">
                <Server size={14} />
                View Projects
              </Link>
              <a
                href={`https://${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-aws-blue hover:text-sky-400 transition-colors"
              >
                <ExternalLink size={13} />
                GitHub
              </a>
            </div>
          </div>
          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3 flex-shrink-0">
            {stats.map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="bg-aws-dark/60 border border-aws-border rounded-lg p-3 min-w-[110px]">
                <Icon size={16} className={`${color} mb-2`} />
                <p className={`text-2xl font-bold ${color}`}>{value}</p>
                <p className="text-aws-text-muted text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Service Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-aws-text-secondary uppercase tracking-wider">
            Recently Visited Services
          </h2>
          <span className="text-xs text-aws-text-muted">ap-south-1</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map(({ href, name, fullName, icon: Icon, color, description, stat, statColor }, i) => (
            <motion.div
              key={href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link href={href} className="block group">
                <div className="aws-card p-4 service-card-hover transition-all duration-200 h-full">
                  {/* Service header */}
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={20} style={{ color }} />
                    </div>
                    <span className={`text-xs font-medium ${statColor}`}>{stat}</span>
                  </div>
                  {/* Service info */}
                  <h3 className="font-semibold text-white group-hover:text-aws-orange transition-colors">
                    {name}
                  </h3>
                  <p className="text-aws-text-muted text-xs mb-2">{fullName}</p>
                  <p className="text-aws-text-secondary text-xs leading-relaxed line-clamp-2">
                    {description}
                  </p>
                  {/* Open arrow */}
                  <div className="mt-3 flex items-center gap-1 text-aws-blue text-xs group-hover:text-sky-400 transition-colors">
                    <span>Open service</span>
                    <ExternalLink size={11} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Account Info */}
        <div className="aws-card p-4 col-span-1">
          <h3 className="text-sm font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Account Info</h3>
          <div className="space-y-2 text-sm">
            {[
              ["Account ID", "123456789012"],
              ["IAM User", "utkarsh-singh"],
              ["Region", "ap-south-1"],
              ["Location", personalInfo.location],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className="text-aws-text-muted">{k}</span>
                <span className="text-aws-text font-mono text-xs">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="aws-card p-4 col-span-1">
          <h3 className="text-sm font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Contact</h3>
          <div className="space-y-2 text-sm">
            {[
              ["Email", personalInfo.email],
              ["GitHub", personalInfo.github],
              ["LinkedIn", personalInfo.linkedin],
              ["Website", personalInfo.website],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between items-center">
                <span className="text-aws-text-muted">{k}</span>
                <span className="text-aws-blue text-xs hover:text-sky-400 cursor-pointer transition-colors">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Status board */}
        <div className="aws-card p-4 col-span-1">
          <h3 className="text-sm font-medium text-aws-text-secondary mb-3 uppercase tracking-wider">Service Health</h3>
          <div className="space-y-2">
            {services.slice(0, 5).map(({ name, href }) => (
              <Link key={href} href={href} className="flex items-center justify-between group">
                <span className="text-aws-text-secondary text-sm group-hover:text-aws-text transition-colors">{name}</span>
                <span className="flex items-center gap-1.5 text-xs text-green-400">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse-slow" />
                  Operational
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

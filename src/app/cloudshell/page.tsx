"use client";

import dynamic from "next/dynamic";
import { ChevronRight, Terminal } from "lucide-react";

const CloudShellTerminal = dynamic(
  () => import("@/components/cloudshell/Terminal"),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 bg-black rounded-lg flex items-center justify-center">
        <div className="text-green-400 font-mono text-sm animate-pulse">
          Loading CloudShell...
        </div>
      </div>
    ),
  }
);

export default function CloudShellPage() {
  return (
    <div className="p-6 flex flex-col h-[calc(100vh-3.5rem)] space-y-4">
      {/* Breadcrumb */}
      <div className="aws-breadcrumb flex-shrink-0">
        <a href="/">Home</a>
        <ChevronRight size={12} />
        <span className="text-aws-text">CloudShell</span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <Terminal size={22} className="text-aws-blue" />
          <div>
            <h1 className="section-title">CloudShell</h1>
            <p className="text-aws-text-muted text-xs">Interactive portfolio terminal · ap-south-1</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-aws-text-muted">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Connected
        </div>
      </div>

      {/* Terminal container */}
      <div className="flex-1 flex flex-col min-h-0 rounded-xl overflow-hidden border border-aws-border shadow-2xl">
        {/* Terminal title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#1a1a2e] border-b border-aws-border flex-shrink-0">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex-1 text-center">
            <span className="text-xs text-aws-text-muted font-mono">
              cloudshell — utkarsh@aws-portfolio — ap-south-1
            </span>
          </div>
          <span className="text-xs text-aws-text-muted font-mono">bash</span>
        </div>

        {/* xterm.js terminal */}
        <div className="flex-1 min-h-0 bg-[#0d1117]">
          <CloudShellTerminal />
        </div>
      </div>

      {/* Tips */}
      <div className="flex-shrink-0 flex flex-wrap gap-2 text-xs">
        {["help", "whoami", "projects", "skills", "contact", "resume", "clear"].map((cmd) => (
          <span
            key={cmd}
            className="px-2 py-1 bg-aws-card border border-aws-border rounded font-mono text-aws-text-secondary hover:text-aws-orange hover:border-aws-orange/40 transition-colors cursor-pointer"
            title={`Type '${cmd}' in the terminal`}
          >
            {cmd}
          </span>
        ))}
      </div>
    </div>
  );
}

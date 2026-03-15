"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Search, Bell, ChevronDown, Globe, HelpCircle, Sun, Moon } from "lucide-react";

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const [regionOpen, setRegionOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  const isDark = theme === "dark";

  return (
    <header
      className="h-14 flex items-center px-4 gap-4 flex-shrink-0 z-10 border-b"
      style={{
        backgroundColor: "var(--aws-header)",
        borderColor: "var(--aws-header-border)",
      }}
    >
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 rounded text-aws-text-secondary hover:text-aws-text hover:bg-aws-sidebar-hover transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 bg-aws-orange rounded-lg flex items-center justify-center shadow-glow-orange">
            <span className="text-white font-bold text-sm">⚡</span>
          </div>
          <span className="text-aws-orange font-bold text-base hidden sm:block tracking-tight">aws</span>
          <span className="text-aws-text-secondary text-xs hidden md:block">| portfolio</span>
        </div>
      </Link>

      {/* Services dropdown */}
      <button className="hidden md:flex items-center gap-1 text-aws-text-secondary text-sm hover:text-aws-text transition-colors px-2 py-1 rounded-lg hover:bg-aws-sidebar-hover">
        Services <ChevronDown size={12} />
      </button>

      {/* Search */}
      <div className={`flex-1 max-w-md relative`}>
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-aws-text-muted pointer-events-none" />
        <input
          type="text"
          placeholder="Search services, resources..."
          className="aws-input pl-8 py-1.5"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      <div className="flex-1" />

      {/* Right actions */}
      <div className="flex items-center gap-0.5">
        {/* Region */}
        <div className="relative">
          <button
            onClick={() => setRegionOpen(!regionOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm text-aws-text-secondary hover:text-aws-text rounded-lg hover:bg-aws-sidebar-hover transition-colors"
          >
            <Globe size={14} />
            <span className="hidden sm:block text-xs">ap-south-1</span>
            <ChevronDown size={11} />
          </button>
          {regionOpen && (
            <div
              className="absolute right-0 top-full mt-1.5 w-44 rounded-xl shadow-2xl z-50 overflow-hidden border"
              style={{ backgroundColor: "var(--aws-card)", borderColor: "var(--aws-border)" }}
            >
              <div className="px-3 py-2 border-b" style={{ borderColor: "var(--aws-border)" }}>
                <p className="text-xs text-aws-text-muted uppercase tracking-wider font-medium">Region</p>
              </div>
              {["ap-south-1", "us-east-1", "eu-west-1", "us-west-2"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRegionOpen(false)}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-aws-sidebar-hover transition-colors ${
                    r === "ap-south-1" ? "text-aws-orange font-medium" : "text-aws-text"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <button className="relative p-2 hover:bg-aws-sidebar-hover rounded-lg text-aws-text-secondary hover:text-aws-text transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-aws-orange rounded-full" />
        </button>

        <button className="p-2 hover:bg-aws-sidebar-hover rounded-lg text-aws-text-secondary hover:text-aws-text transition-colors hidden sm:flex">
          <HelpCircle size={16} />
        </button>

        {/* ── Theme toggle ── */}
        {mounted && (
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="p-2 rounded-lg text-aws-text-secondary hover:text-aws-text transition-all duration-200 hover:bg-aws-sidebar-hover relative group"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            <div className="relative w-4 h-4">
              {/* Sun (shown in dark mode — click to go light) */}
              <Sun
                size={16}
                className={`absolute inset-0 transition-all duration-300 ${
                  isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-75"
                }`}
              />
              {/* Moon (shown in light mode — click to go dark) */}
              <Moon
                size={16}
                className={`absolute inset-0 transition-all duration-300 ${
                  !isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
                }`}
              />
            </div>
            {/* Tooltip */}
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs px-2 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{ backgroundColor: "var(--aws-card)", color: "var(--aws-text)", border: "1px solid var(--aws-border)" }}>
              {isDark ? "Light mode" : "Dark mode"}
            </span>
          </button>
        )}

        {/* Account */}
        <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-aws-sidebar-hover rounded-lg transition-colors ml-1">
          <div className="w-6 h-6 rounded-full bg-aws-orange/20 border border-aws-orange/40 flex items-center justify-center">
            <span className="text-aws-orange font-bold text-xs">US</span>
          </div>
          <span className="text-aws-text text-sm hidden md:block">utkarsh-singh</span>
          <ChevronDown size={11} className="text-aws-text-secondary hidden md:block" />
        </button>
      </div>
    </header>
  );
}

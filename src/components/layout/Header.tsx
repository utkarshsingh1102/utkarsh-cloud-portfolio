"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, Bell, ChevronDown, Globe, HelpCircle, Settings } from "lucide-react";

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const [regionOpen, setRegionOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="h-14 bg-aws-header border-b border-aws-header-border flex items-center px-4 gap-4 flex-shrink-0 z-10">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 hover:bg-aws-sidebar-hover rounded text-aws-text-secondary hover:text-aws-text transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 bg-aws-orange rounded flex items-center justify-center">
            <span className="text-aws-dark font-bold text-sm">⚡</span>
          </div>
          <span className="text-aws-orange font-bold text-base hidden sm:block">aws</span>
          <span className="text-aws-text-secondary text-xs hidden md:block">| portfolio</span>
        </div>
      </Link>

      {/* Services dropdown (decorative) */}
      <button className="hidden md:flex items-center gap-1 text-aws-text text-sm hover:text-white transition-colors px-2 py-1 rounded hover:bg-aws-sidebar-hover">
        Services <ChevronDown size={12} />
      </button>

      {/* Search */}
      <div className={`flex-1 max-w-md relative ${searchFocused ? "ring-1 ring-aws-blue rounded" : ""}`}>
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-aws-text-muted pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search services, resources..."
          className="w-full bg-aws-dark border border-aws-border text-aws-text placeholder-aws-text-muted rounded pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:border-aws-blue transition-colors"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      <div className="flex-1" />

      {/* Right side actions */}
      <div className="flex items-center gap-1">
        {/* Region selector */}
        <div className="relative">
          <button
            onClick={() => setRegionOpen(!regionOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-aws-text hover:bg-aws-sidebar-hover rounded transition-colors"
          >
            <Globe size={14} className="text-aws-text-secondary" />
            <span className="hidden sm:block text-xs">ap-south-1</span>
            <ChevronDown size={12} className="text-aws-text-secondary" />
          </button>
          {regionOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-aws-navy border border-aws-border rounded shadow-xl z-50">
              <div className="p-2 border-b border-aws-border">
                <p className="text-xs text-aws-text-secondary uppercase tracking-wider">Region</p>
              </div>
              {["ap-south-1", "us-east-1", "eu-west-1", "us-west-2"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRegionOpen(false)}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-aws-sidebar-hover transition-colors ${
                    r === "ap-south-1" ? "text-aws-orange" : "text-aws-text"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="relative p-2 hover:bg-aws-sidebar-hover rounded text-aws-text-secondary hover:text-aws-text transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-aws-orange rounded-full" />
        </button>

        <button className="p-2 hover:bg-aws-sidebar-hover rounded text-aws-text-secondary hover:text-aws-text transition-colors hidden sm:flex">
          <HelpCircle size={16} />
        </button>

        <button className="p-2 hover:bg-aws-sidebar-hover rounded text-aws-text-secondary hover:text-aws-text transition-colors hidden sm:flex">
          <Settings size={16} />
        </button>

        {/* Account */}
        <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-aws-sidebar-hover rounded transition-colors ml-1">
          <div className="w-6 h-6 rounded-full bg-aws-orange/20 border border-aws-orange/40 flex items-center justify-center">
            <span className="text-aws-orange font-bold text-xs">US</span>
          </div>
          <span className="text-aws-text text-sm hidden md:block">utkarsh-singh</span>
          <ChevronDown size={12} className="text-aws-text-secondary hidden md:block" />
        </button>
      </div>
    </header>
  );
}

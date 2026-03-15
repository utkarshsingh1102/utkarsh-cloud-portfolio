"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Server, Database, Zap, Activity, Shield, Terminal,
  Network, Home, ChevronLeft, ChevronRight, X
} from "lucide-react";

const services = [
  { href: "/", label: "Home", icon: Home, shortLabel: "Home" },
  { href: "/ec2", label: "EC2", icon: Server, shortLabel: "EC2", badge: "6" },
  { href: "/s3", label: "S3", icon: Database, shortLabel: "S3" },
  { href: "/lambda", label: "Lambda", icon: Zap, shortLabel: "λ" },
  { href: "/cloudwatch", label: "CloudWatch", icon: Activity, shortLabel: "CW" },
  { href: "/iam", label: "IAM", icon: Shield, shortLabel: "IAM" },
  { href: "/cloudshell", label: "CloudShell", icon: Terminal, shortLabel: ">_" },
  { href: "/vpc", label: "VPC", icon: Network, shortLabel: "VPC" },
];

interface SidebarProps {
  open: boolean;
  collapsed: boolean;
  onCollapse: () => void;
  onClose: () => void;
}

export default function Sidebar({ open, collapsed, onCollapse, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`
        fixed lg:relative z-30 h-full flex flex-col
        bg-aws-sidebar border-r border-aws-border
        transition-all duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        ${collapsed ? "w-14" : "w-56"}
      `}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between h-14 px-3 border-b border-aws-border bg-aws-navy flex-shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-5 h-5 bg-aws-orange rounded-sm flex-shrink-0 flex items-center justify-center">
              <span className="text-aws-dark font-bold text-xs">U</span>
            </div>
            <span className="text-aws-text font-semibold text-sm truncate">AWS Console</span>
          </div>
        )}
        {collapsed && (
          <div className="w-6 h-6 bg-aws-orange rounded-sm flex items-center justify-center mx-auto">
            <span className="text-aws-dark font-bold text-xs">U</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <button
            onClick={onCollapse}
            className="hidden lg:flex p-1 hover:bg-aws-sidebar-hover rounded text-aws-text-secondary hover:text-aws-text transition-colors"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
          <button
            onClick={onClose}
            className="lg:hidden p-1 hover:bg-aws-sidebar-hover rounded text-aws-text-secondary"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Navigation label */}
      {!collapsed && (
        <div className="px-3 py-2 mt-1">
          <span className="text-aws-text-muted text-xs uppercase tracking-wider font-medium">Services</span>
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-1">
        {services.map(({ href, label, icon: Icon, shortLabel, badge }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              title={collapsed ? label : undefined}
              className={`
                flex items-center gap-3 px-3 py-2.5 mx-1 rounded transition-all duration-200 group relative
                ${isActive
                  ? "bg-aws-orange/10 text-aws-orange border-l-2 border-aws-orange pl-2.5 glow-orange"
                  : "text-aws-text-secondary hover:text-aws-text hover:bg-aws-sidebar-hover border-l-2 border-transparent"
                }
              `}
            >
              <Icon
                size={16}
                className={`flex-shrink-0 transition-colors ${isActive ? "text-aws-orange" : "text-aws-text-secondary group-hover:text-aws-text"}`}
              />
              {!collapsed && (
                <>
                  <span className="text-sm font-medium truncate">{label}</span>
                  {badge && (
                    <span className="ml-auto text-xs bg-aws-blue/20 text-aws-blue px-1.5 py-0.5 rounded-full">
                      {badge}
                    </span>
                  )}
                </>
              )}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-aws-navy text-aws-text text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-aws-border">
                  {label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="border-t border-aws-border p-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-aws-orange/20 border border-aws-orange/30 flex items-center justify-center flex-shrink-0">
              <span className="text-aws-orange font-bold text-xs">US</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-aws-text text-xs font-medium truncate">Utkarsh Singh</p>
              <p className="text-aws-text-muted text-xs truncate">ap-south-1</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

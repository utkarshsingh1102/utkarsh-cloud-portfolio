"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Server, Database, Zap, Activity, Shield, Terminal,
  Network, Home, ChevronLeft, ChevronRight, X
} from "lucide-react";

const services = [
  { href: "/",           label: "Home",       icon: Home,     badge: null },
  { href: "/ec2",        label: "EC2",         icon: Server,   badge: "6"  },
  { href: "/s3",         label: "S3",          icon: Database, badge: null },
  { href: "/lambda",     label: "Lambda",      icon: Zap,      badge: null },
  { href: "/cloudwatch", label: "CloudWatch",  icon: Activity, badge: null },
  { href: "/iam",        label: "IAM",         icon: Shield,   badge: null },
  { href: "/cloudshell", label: "CloudShell",  icon: Terminal, badge: null },
  { href: "/vpc",        label: "VPC",         icon: Network,  badge: null },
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
        border-r transition-all duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        ${collapsed ? "w-14" : "w-56"}
      `}
      style={{
        backgroundColor: "var(--aws-sidebar)",
        borderColor: "var(--aws-border)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between h-14 px-3 flex-shrink-0 border-b"
        style={{ backgroundColor: "var(--aws-navy)", borderColor: "var(--aws-border)" }}
      >
        {!collapsed && (
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-5 h-5 bg-aws-orange rounded-md flex-shrink-0 flex items-center justify-center">
              <span className="text-white font-bold text-xs">U</span>
            </div>
            <span className="text-aws-text font-semibold text-sm truncate">AWS Console</span>
          </div>
        )}
        {collapsed && (
          <div className="w-6 h-6 bg-aws-orange rounded-md flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-xs">U</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <button
            onClick={onCollapse}
            className="hidden lg:flex p-1 rounded text-aws-text-secondary hover:text-aws-text transition-colors hover:bg-aws-sidebar-hover"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded text-aws-text-secondary hover:text-aws-text transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Label */}
      {!collapsed && (
        <div className="px-3 pt-3 pb-1">
          <span className="text-aws-text-muted text-xs uppercase tracking-widest font-semibold">
            Services
          </span>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-1 px-1.5 space-y-0.5">
        {services.map(({ href, label, icon: Icon, badge }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              title={collapsed ? label : undefined}
              className="flex items-center gap-3 px-2.5 py-2.5 rounded-lg transition-all duration-200 group relative"
              style={isActive ? {
                backgroundColor: "rgba(255,153,0,0.1)",
                color: "#ff9900",
                boxShadow: "inset 2px 0 0 #ff9900",
              } : {
                color: "var(--aws-text-secondary)",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "var(--aws-sidebar-hover)";
                  (e.currentTarget as HTMLElement).style.color = "var(--aws-text)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "";
                  (e.currentTarget as HTMLElement).style.color = "var(--aws-text-secondary)";
                }
              }}
            >
              <Icon
                size={16}
                className="flex-shrink-0 transition-colors"
                style={{ color: isActive ? "#ff9900" : "inherit" }}
              />
              {!collapsed && (
                <>
                  <span className="text-sm font-medium truncate">{label}</span>
                  {badge && (
                    <span
                      className="ml-auto text-xs px-1.5 py-0.5 rounded-full font-medium"
                      style={{
                        backgroundColor: "color-mix(in srgb, var(--aws-blue) 12%, transparent)",
                        color: "var(--aws-blue)",
                      }}
                    >
                      {badge}
                    </span>
                  )}
                </>
              )}
              {/* Tooltip when collapsed */}
              {collapsed && (
                <div
                  className="absolute left-full ml-3 px-2.5 py-1.5 text-xs rounded-lg shadow-xl
                             opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none
                             whitespace-nowrap z-50 border"
                  style={{
                    backgroundColor: "var(--aws-card)",
                    color: "var(--aws-text)",
                    borderColor: "var(--aws-border)",
                  }}
                >
                  {label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div
          className="border-t p-3 flex-shrink-0"
          style={{ borderColor: "var(--aws-border)" }}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-aws-orange/20 border border-aws-orange/30 flex items-center justify-center flex-shrink-0">
              <span className="text-aws-orange font-bold text-xs">US</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-aws-text text-xs font-semibold truncate">Utkarsh Singh</p>
              <p className="text-aws-text-muted text-xs truncate">ap-south-1</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

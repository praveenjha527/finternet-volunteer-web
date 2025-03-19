"use client";

import type React from "react";
import { useState } from "react";
import {
  Activity,
  Cpu,
  HardDrive,
  Home,
  Layers,
  Menu,
  Users,
  X,
  ChevronDown,
  ChevronRight,
  ServerCrash,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

interface SidebarProps {
  stats: {
    memoryUtilization: number;
    cpuUtilization: number;
    concurrencyLevel: number;
    latency: number;
    diskIO: number;
    networkUsage: number;
    uptime: number;
  };
}

export function Sidebar({ stats }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [infrastructureExpanded, setInfrastructureExpanded] = useState(false);

  return (
    <div
      className={cn(
        "bg-white border-r border-gray-200 h-screen transition-all duration-300 ease-in-out flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex justify-between items-center p-4 border-gray-200 border-b">
        {!collapsed && (
          <div className="font-bold text-blue-600 text-lg">Finternet</div>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </Button>
      </div>

      <div className="flex-1 py-4 overflow-auto">
        <div className="space-y-1 px-3">
          <NavItem
            icon={<Home size={18} />}
            label="Dashboard"
            active
            href="/"
            collapsed={collapsed}
          />

          {/* Infrastructure Section */}
          {collapsed ? (
            <NavItem
              icon={<ServerCrash size={18} />}
              label="Infrastructure"
              collapsed={collapsed}
            />
          ) : (
            <div className="space-y-1">
              <Button
                variant="ghost"
                className="justify-between hover:bg-blue-50 px-3 w-full font-normal text-gray-600 hover:text-blue-700"
                onClick={() =>
                  setInfrastructureExpanded(!infrastructureExpanded)
                }
              >
                <span className="flex items-center">
                  <ServerCrash size={18} className="mr-3" />
                  <span>Infrastructure</span>
                </span>
                {infrastructureExpanded ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </Button>

              {infrastructureExpanded && (
                <div className="space-y-1 pl-8">
                  <NavItem
                    icon={<Cpu size={16} />}
                    label="Metrics"
                    collapsed={false}
                    subItem
                  />
                  <NavItem
                    icon={<Layers size={16} />}
                    label="Shards"
                    collapsed={false}
                    subItem
                  />
                </div>
              )}
            </div>
          )}

          <NavItem
            icon={<Users size={18} />}
            label="VPA Directory"
            href="/vpa-directory"
            collapsed={collapsed}
          />
        </div>

        {!collapsed && (
          <div className="mt-8 px-4">
            <h3 className="mb-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">
              Quick Stats
            </h3>

            <div className="space-y-6">
              <MetricItem
                icon={<HardDrive size={16} />}
                label="Memory"
                value={`${Math.round(stats.memoryUtilization)}%`}
                progress={stats.memoryUtilization}
                color={stats.memoryUtilization > 80 ? "amber" : "green"}
              />

              <MetricItem
                icon={<Cpu size={16} />}
                label="CPU"
                value={`${Math.round(stats.cpuUtilization)}%`}
                progress={stats.cpuUtilization}
                color={stats.cpuUtilization > 80 ? "amber" : "green"}
              />

              <MetricItem
                icon={<Activity size={16} />}
                label="Latency"
                value={`${stats.latency}ms`}
                progress={(stats.latency / 100) * 100}
                color={stats.latency > 50 ? "amber" : "green"}
              />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-gray-200 border-t">
        {!collapsed ? (
          <div className="flex items-center">
            <div className="flex justify-center items-center bg-blue-100 rounded-full w-8 h-8 font-medium text-blue-600">
              A
            </div>
            <div className="ml-3">
              <div className="font-medium text-gray-900 text-sm">
                Admin User
              </div>
              <div className="text-gray-500 text-xs">admin@finternet</div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="flex justify-center items-center bg-blue-100 rounded-full w-8 h-8 font-medium text-blue-600">
              A
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed: boolean;
  href?: string;
  subItem?: boolean;
  smallerText?: boolean;
}

function NavItem({
  icon,
  label,
  active,
  collapsed,
  href,
  subItem,
  smallerText,
}: NavItemProps) {
  const content = (
    <>
      <span className={collapsed ? "mx-auto" : "mr-3"}>{icon}</span>
      {!collapsed && (
        <span className={smallerText ? "text-sm" : ""}>{label}</span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "flex w-full items-center justify-start font-normal px-3 py-2 rounded-md",
          active
            ? "bg-blue-50 text-blue-700"
            : "text-gray-600 hover:text-blue-700 hover:bg-blue-50",
          subItem && "py-1.5 text-sm"
        )}
      >
        {content}
      </Link>
    );
  }

  return (
    <Button
      variant="ghost"
      className={cn(
        "w-full justify-start font-normal",
        active
          ? "bg-blue-50 text-blue-700"
          : "text-gray-600 hover:text-blue-700 hover:bg-blue-50",
        collapsed ? "px-3" : "px-3",
        subItem && "py-1.5 text-sm"
      )}
    >
      {content}
    </Button>
  );
}

interface MetricItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  progress: number;
  color: "blue" | "green" | "amber" | "indigo";
  showMax?: boolean;
  max?: string;
}

function MetricItem({
  icon,
  label,
  value,
  progress,
  color,
  showMax,
  max,
}: MetricItemProps) {
  const colorClasses = {
    blue: "text-blue-600",
    green: "text-green-600",
    amber: "text-amber-600",
    indigo: "text-indigo-600",
  };

  const progressColors = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    amber: "bg-amber-600",
    indigo: "bg-indigo-600",
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <span className={cn("mr-2", colorClasses[color])}>{icon}</span>
          <span className="text-gray-600 text-sm">{label}</span>
        </div>
        <div className="flex items-center">
          <span className="font-medium text-gray-900 text-sm">{value}</span>
          {showMax && (
            <span className="ml-1 text-gray-500 text-xs">/ {max}</span>
          )}
        </div>
      </div>
      <Progress
        value={progress}
        className={`h-1.5`}
        indicatorClassName={progressColors[color]}
      />
    </div>
  );
}

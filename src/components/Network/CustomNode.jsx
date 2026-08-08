// src/components/Network/CustomNode.jsx

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";

import {
  User,
  Shield,
  FileText,
  Clock3,
  Briefcase,
  FolderOpen,
} from "lucide-react";

const nodeConfig = {
  case: {
    icon: FolderOpen,
    color: "bg-blue-600",
    border: "border-blue-500",
  },

  suspect: {
    icon: User,
    color: "bg-red-600",
    border: "border-red-500",
  },

  evidence: {
    icon: FileText,
    color: "bg-amber-500",
    border: "border-amber-400",
  },

  timeline: {
    icon: Clock3,
    color: "bg-violet-600",
    border: "border-violet-500",
  },

  officer: {
    icon: Briefcase,
    color: "bg-emerald-600",
    border: "border-emerald-500",
  },

  witness: {
    icon: Shield,
    color: "bg-green-600",
    border: "border-green-500",
  },
};

function CustomNode({ data }) {
  const config =
    nodeConfig[data.category] || nodeConfig.case;

  const Icon = config.icon;

  return (
    <div
      className={`
        relative
        w-56
        overflow-hidden
        rounded-xl
        border
        ${config.border}
        bg-zinc-900
        shadow-xl
        transition-all
        duration-200
        hover:scale-105
        hover:shadow-2xl
      `}
    >
      {/* Target Handle */}
      <Handle
        type="target"
        position={Position.Top}
        className="!h-2 !w-2 !border-2 !border-zinc-900 !bg-zinc-400"
      />

      {/* Header */}
      <div
        className={`
          flex
          items-center
          gap-3
          px-3
          py-2.5
          text-white
          ${config.color}
        `}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/20">
          <Icon size={17} />
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
            {data.category}
          </p>

          <p className="truncate text-sm font-semibold text-white">
            {data.title}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-2 px-3 py-3">

        {data.subtitle && (
          <p className="truncate text-xs text-zinc-300">
            {data.subtitle}
          </p>
        )}

        {/* Status */}
        {data.status && (
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-zinc-500">
              Status
            </span>

            <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-200">
              {data.status}
            </span>
          </div>
        )}

        {/* Risk */}
        {data.risk && (
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-zinc-500">
              Risk
            </span>

            <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-red-400">
              {data.risk}
            </span>
          </div>
        )}
      </div>

      {/* Source Handle */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!h-2 !w-2 !border-2 !border-zinc-900 !bg-zinc-400"
      />
    </div>
  );
}

export default memo(CustomNode);
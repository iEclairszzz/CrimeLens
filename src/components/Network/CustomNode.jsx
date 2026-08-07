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
    <>
      <Handle
        type="target"
        position={Position.Top}
      />

      <div
        className={`
          w-64
          rounded-xl
          border
          ${config.border}
          bg-zinc-900
          shadow-lg
          transition-all
          duration-200
          hover:scale-105
          hover:shadow-2xl
        `}
      >
        {/* Header */}

        <div
          className={`
            flex
            items-center
            gap-3
            rounded-t-xl
            px-4
            py-3
            text-white
            ${config.color}
          `}
        >
          <Icon size={18} />

          <span className="font-semibold">
            {data.title}
          </span>
        </div>

        {/* Body */}

        <div className="space-y-2 p-4 text-sm">
          <div>
            <p className="text-zinc-400">
              Type
            </p>

            <p className="font-medium text-white capitalize">
              {data.category}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">
              Details
            </p>

            <p className="text-zinc-200">
              {data.subtitle}
            </p>
          </div>

          {data.status && (
            <div>
              <p className="text-zinc-400">
                Status
              </p>

              <p className="text-green-400">
                {data.status}
              </p>
            </div>
          )}

          {data.risk && (
            <div>
              <p className="text-zinc-400">
                Risk
              </p>

              <p className="text-red-400">
                {data.risk}
              </p>
            </div>
          )}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
      />
    </>
  );
}

export default memo(CustomNode);
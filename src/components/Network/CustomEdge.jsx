// import {
//   BaseEdge,
//   EdgeLabelRenderer,
//   getSmoothStepPath,
// } from "@xyflow/react";

// export default function CustomEdge({
//   id,
//   sourceX,
//   sourceY,
//   targetX,
//   targetY,
//   sourcePosition,
//   targetPosition,
//   label,
//   selected,
// }) {
//   const [edgePath, labelX, labelY] = getSmoothStepPath({
//     sourceX,
//     sourceY,
//     targetX,
//     targetY,
//     sourcePosition,
//     targetPosition,
//   });

//   return (
//     <>
//       <BaseEdge
//         id={id}
//         path={edgePath}
//         style={{
//           stroke: selected ? "#3b82f6" : "#52525b",
//           strokeWidth: selected ? 3 : 2,
//         }}
//       />

//       {label && (
//         <EdgeLabelRenderer>
//           <div
//             style={{
//               position: "absolute",
//               transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
//               pointerEvents: "none",
//             }}
//             className="
//               rounded-md
//               border
//               border-zinc-700
//               bg-zinc-900
//               px-2
//               py-1
//               text-xs
//               font-medium
//               text-zinc-300
//               shadow-lg
//             "
//           >
//             {label}
//           </div>
//         </EdgeLabelRenderer>
//       )}
//     </>
//   );
// }

// src/components/Network/CustomEdge.jsx

import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  MarkerType,
} from "@xyflow/react";

const edgeConfig = {
  Assigned: {
    label: "Assigned",
    color: "#10b981",
    background: "#064e3b",
  },

  Suspect: {
    label: "Suspect",
    color: "#ef4444",
    background: "#450a0a",
  },

  Evidence: {
    label: "Evidence",
    color: "#f59e0b",
    background: "#451a03",
  },

  Timeline: {
    label: "Timeline",
    color: "#8b5cf6",
    background: "#2e1065",
  },
};

export default function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  label,
  style = {},
}) {
  const relationship =
    label || data?.label || "Related";

  const config =
    edgeConfig[relationship] || {
      label: relationship,
      color: "#71717a",
      background: "#27272a",
    };

  const [edgePath, labelX, labelY] =
    getBezierPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
      curvature: 0.25,
    });

  const stroke =
    style.stroke || config.color;

  const strokeWidth =
    style.strokeWidth || 2;

  const opacity =
    style.opacity ?? 1;

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke,
          strokeWidth,
          opacity,
        }}
        markerEnd={{
          type: MarkerType.ArrowClosed,
          color: stroke,
          width: 18,
          height: 18,
        }}
      />

      <EdgeLabelRenderer>
        <div
          className="nodrag nopan pointer-events-none absolute"
          style={{
            transform: `
              translate(-50%, -50%)
              translate(${labelX}px, ${labelY}px)
            `,
            opacity,
          }}
        >
          <div
            className="rounded-md border px-2 py-1 text-[10px] font-medium shadow-lg backdrop-blur"
            style={{
              color: config.color,
              backgroundColor: `color-mix(in srgb, ${config.color} 12%, var(--bg-card))`,
              borderColor: `${config.color}40`,
            }}
          >
            {config.label}
          </div>
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

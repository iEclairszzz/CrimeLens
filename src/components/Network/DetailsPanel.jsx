// // src/components/Network/DetailsPanel.jsx

// export default function DetailsPanel({ selectedNode }) {
//   if (!selectedNode) {
//     return (
//       <div className="flex h-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 p-6">
//         <p className="text-center text-sm text-zinc-500">
//           Select a node to view details.
//         </p>
//       </div>
//     );
//   }

//   const data = selectedNode.data;

//   return (
//     <div className="h-full overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900">
//       <div className="border-b border-zinc-800 p-5">
//         <p className="text-xs uppercase tracking-widest text-zinc-500">
//           {data.category}
//         </p>

//         <h2 className="mt-1 text-2xl font-bold text-white">
//           {data.title}
//         </h2>

//         <p className="mt-1 text-sm text-zinc-400">
//           {data.subtitle}
//         </p>
//       </div>

//       <div className="space-y-5 p-5">
//         {Object.entries(data)
//           .filter(
//             ([key]) =>
//               !["title", "subtitle", "category"].includes(key)
//           )
//           .map(([key, value]) => (
//             <div key={key}>
//               <p className="mb-1 text-xs uppercase tracking-wide text-zinc-500">
//                 {key.replace(/([A-Z])/g, " $1")}
//               </p>

//               <p className="text-sm text-zinc-200">
//                 {Array.isArray(value)
//                   ? value.join(", ")
//                   : String(value)}
//               </p>
//             </div>
//           ))}
//       </div>
//     </div>
//   );
// }

// src/components/Network/DetailsPanel.jsx

// import {
//   User,
//   Shield,
//   FileText,
//   Clock3,
//   Briefcase,
//   FolderOpen,
//   Calendar,
//   AlertTriangle,
//   Database,
//   Building2,
//   Link2,
//   X,
// } from "lucide-react";

// const nodeConfig = {
//   case: {
//     icon: FolderOpen,
//     color: "text-blue-400",
//     bg: "bg-blue-500/10",
//     border: "border-blue-500/30",
//     label: "Case",
//   },

//   suspect: {
//     icon: User,
//     color: "text-red-400",
//     bg: "bg-red-500/10",
//     border: "border-red-500/30",
//     label: "Suspect",
//   },

//   evidence: {
//     icon: FileText,
//     color: "text-amber-400",
//     bg: "bg-amber-500/10",
//     border: "border-amber-500/30",
//     label: "Evidence",
//   },

//   timeline: {
//     icon: Clock3,
//     color: "text-violet-400",
//     bg: "bg-violet-500/10",
//     border: "border-violet-500/30",
//     label: "Timeline Event",
//   },

//   officer: {
//     icon: Briefcase,
//     color: "text-emerald-400",
//     bg: "bg-emerald-500/10",
//     border: "border-emerald-500/30",
//     label: "Officer",
//   },

//   witness: {
//     icon: Shield,
//     color: "text-green-400",
//     bg: "bg-green-500/10",
//     border: "border-green-500/30",
//     label: "Witness",
//   },
// };

// function InfoRow({ icon: Icon, label, children }) {
//   if (
//     children === undefined ||
//     children === null ||
//     children === ""
//   ) {
//     return null;
//   }

//   return (
//     <div className="flex gap-3 border-b border-zinc-800 py-3 last:border-0">
//       <div className="mt-0.5 text-zinc-500">
//         <Icon size={15} />
//       </div>

//       <div className="min-w-0 flex-1">
//         <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
//           {label}
//         </p>

//         <div className="mt-1 text-sm text-zinc-200">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// }

// function Badge({ children, className = "" }) {
//   return (
//     <span
//       className={`inline-flex rounded-full bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-200 ${className}`}
//     >
//       {children}
//     </span>
//   );
// }

// function DetailsPanel({ selectedNode }) {
//   if (!selectedNode) {
//     return (
//       <div className="flex h-full min-h-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 p-6">
//         <div className="text-center">
//           <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900">
//             <Link2
//               size={20}
//               className="text-zinc-500"
//             />
//           </div>

//           <p className="text-sm font-medium text-zinc-300">
//             Select a node
//           </p>

//           <p className="mt-1 text-xs text-zinc-500">
//             Click an entity in the graph to view its details.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   const data = selectedNode.data;

//   const config =
//     nodeConfig[data.category] || nodeConfig.case;

//   const Icon = config.icon;

//   return (
//     <div
//       className={`
//         flex
//         h-full
//         min-h-0
//         flex-col
//         overflow-hidden
//         rounded-xl
//         border
//         ${config.border}
//         bg-zinc-950
//       `}
//     >
//       {/* ================================================= */}
//       {/* HEADER */}
//       {/* ================================================= */}

//       <div
//         className={`
//           border-b
//           ${config.border}
//           ${config.bg}
//           p-4
//         `}
//       >
//         <div className="flex items-start justify-between gap-3">
//           <div className="flex min-w-0 items-center gap-3">
//             <div
//               className={`
//                 flex
//                 h-10
//                 w-10
//                 shrink-0
//                 items-center
//                 justify-center
//                 rounded-lg
//                 bg-zinc-900
//                 ${config.color}
//               `}
//             >
//               <Icon size={20} />
//             </div>

//             <div className="min-w-0">
//               <p
//                 className={`
//                   text-[10px]
//                   font-semibold
//                   uppercase
//                   tracking-widest
//                   ${config.color}
//                 `}
//               >
//                 {config.label}
//               </p>

//               <h3 className="mt-0.5 truncate text-base font-semibold text-white">
//                 {data.title}
//               </h3>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => {
//               // The parent currently controls selectedNode.
//               // This button is intentionally visual for now.
//             }}
//             className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-zinc-800 hover:text-white"
//             title="Close"
//           >
//             <X size={16} />
//           </button>
//         </div>
//       </div>

//       {/* ================================================= */}
//       {/* CONTENT */}
//       {/* ================================================= */}

//       <div className="flex-1 overflow-y-auto p-4">

//         {/* ================= CASE ================= */}

//         {data.category === "case" && (
//           <div className="space-y-1">
//             <InfoRow
//               icon={Database}
//               label="Case ID"
//             >
//               {data.subtitle}
//             </InfoRow>

//             <InfoRow
//               icon={AlertTriangle}
//               label="Priority"
//             >
//               <Badge className="text-red-400">
//                 {data.priority}
//               </Badge>
//             </InfoRow>

//             <InfoRow
//               icon={Shield}
//               label="Status"
//             >
//               <Badge className="text-emerald-400">
//                 {data.status}
//               </Badge>
//             </InfoRow>

//             <InfoRow
//               icon={FolderOpen}
//               label="Category"
//             >
//               {data.categoryName}
//             </InfoRow>

//             {data.summary && (
//               <div className="pt-4">
//                 <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
//                   Summary
//                 </p>

//                 <p className="text-sm leading-6 text-zinc-300">
//                   {data.summary}
//                 </p>
//               </div>
//             )}
//           </div>
//         )}

//         {/* ================= OFFICER ================= */}

//         {data.category === "officer" && (
//           <div className="space-y-1">
//             <InfoRow
//               icon={Briefcase}
//               label="Role"
//             >
//               {data.subtitle}
//             </InfoRow>

//             <InfoRow
//               icon={Building2}
//               label="Department"
//             >
//               {data.department}
//             </InfoRow>

//             {data.collaboratingUnits?.length > 0 && (
//               <div className="pt-4">
//                 <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
//                   Collaborating Units
//                 </p>

//                 <div className="flex flex-wrap gap-2">
//                   {data.collaboratingUnits.map((unit) => (
//                     <Badge key={unit}>
//                       {unit}
//                     </Badge>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* ================= SUSPECT ================= */}

//         {data.category === "suspect" && (
//           <div className="space-y-1">
//             <InfoRow
//               icon={User}
//               label="Role"
//             >
//               {data.subtitle}
//             </InfoRow>

//             <InfoRow
//               icon={AlertTriangle}
//               label="Risk"
//             >
//               <Badge className="text-red-400">
//                 {data.risk}
//               </Badge>
//             </InfoRow>

//             <InfoRow
//               icon={Shield}
//               label="Status"
//             >
//               <Badge>
//                 {data.status}
//               </Badge>
//             </InfoRow>

//             {data.aliases?.length > 0 && (
//               <div className="pt-4">
//                 <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
//                   Known Aliases
//                 </p>

//                 <div className="flex flex-wrap gap-2">
//                   {data.aliases.map((alias) => (
//                     <Badge key={alias}>
//                       {alias}
//                     </Badge>
//                   ))}
//                 </div>
//               </div>
//             )}

//             <InfoRow
//               icon={FileText}
//               label="Linked Evidence"
//             >
//               {data.evidenceLinked} items
//             </InfoRow>

//             <InfoRow
//               icon={Calendar}
//               label="Last Updated"
//             >
//               {data.lastUpdated}
//             </InfoRow>
//           </div>
//         )}

//         {/* ================= EVIDENCE ================= */}

//         {data.category === "evidence" && (
//           <div className="space-y-1">
//             <InfoRow
//               icon={Database}
//               label="Evidence ID"
//             >
//               {data.evidenceId}
//             </InfoRow>

//             <InfoRow
//               icon={FileText}
//               label="Type"
//             >
//               {data.subtitle}
//             </InfoRow>

//             <InfoRow
//               icon={FolderOpen}
//               label="Category"
//             >
//               {data.categoryName}
//             </InfoRow>

//             <InfoRow
//               icon={Shield}
//               label="Status"
//             >
//               <Badge className="text-emerald-400">
//                 {data.status}
//               </Badge>
//             </InfoRow>

//             <InfoRow
//               icon={User}
//               label="Uploaded By"
//             >
//               {data.uploadedBy}
//             </InfoRow>

//             <InfoRow
//               icon={Calendar}
//               label="Date Added"
//             >
//               {data.dateAdded}
//             </InfoRow>

//             {/* Chain of Custody */}

//             {data.chainOfCustody?.length > 0 && (
//               <div className="pt-5">
//                 <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
//                   Chain of Custody
//                 </p>

//                 <div className="space-y-3">
//                   {data.chainOfCustody.map(
//                     (entry, index) => (
//                       <div
//                         key={`${entry.holder}-${index}`}
//                         className="relative pl-5"
//                       >
//                         {index <
//                           data.chainOfCustody.length - 1 && (
//                           <div className="absolute left-[4px] top-3 h-full w-px bg-zinc-800" />
//                         )}

//                         <div className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-amber-500" />

//                         <p className="text-xs font-medium text-zinc-200">
//                           {entry.action}
//                         </p>

//                         <p className="mt-0.5 text-xs text-zinc-500">
//                           {entry.holder}
//                         </p>

//                         <p className="mt-0.5 text-[10px] text-zinc-600">
//                           {entry.date}
//                         </p>
//                       </div>
//                     )
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* ================= TIMELINE ================= */}

//         {data.category === "timeline" && (
//           <div className="space-y-1">
//             <InfoRow
//               icon={Clock3}
//               label="Event Type"
//             >
//               {data.subtitle}
//             </InfoRow>

//             <InfoRow
//               icon={Calendar}
//               label="Date"
//             >
//               {data.date}
//             </InfoRow>

//             <InfoRow
//               icon={Clock3}
//               label="Time"
//             >
//               {data.time}
//             </InfoRow>

//             <InfoRow
//               icon={User}
//               label="Officer / Unit"
//             >
//               {data.officer}
//             </InfoRow>

//             {data.description && (
//               <div className="pt-4">
//                 <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
//                   Description
//                 </p>

//                 <p className="text-sm leading-6 text-zinc-300">
//                   {data.description}
//                 </p>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default DetailsPanel;

// src/components/Network/DetailsPanel.jsx

import {
  User,
  Shield,
  FileText,
  Clock3,
  Briefcase,
  FolderOpen,
  X,
} from "lucide-react";

const categoryConfig = {
  case: {
    label: "Case",
    icon: FolderOpen,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },

  suspect: {
    label: "Suspect",
    icon: User,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
  },

  evidence: {
    label: "Evidence",
    icon: FileText,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },

  timeline: {
    label: "Timeline Event",
    icon: Clock3,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },

  officer: {
    label: "Officer",
    icon: Briefcase,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },

  witness: {
    label: "Witness",
    icon: Shield,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
};

export default function DetailsPanel({
  selectedNode,
}) {
  // ====================================================
  // EMPTY STATE
  // ====================================================

  if (!selectedNode) {
    return (
      <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 p-6 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900">
          <FolderOpen
            size={20}
            className="text-zinc-600"
          />
        </div>

        <h3 className="text-sm font-semibold text-zinc-300">
          No entity selected
        </h3>

        <p className="mt-2 max-w-[220px] text-xs leading-5 text-zinc-600">
          Click an entity in the network to view its
          investigation details.
        </p>
      </div>
    );
  }

  const data = selectedNode.data;

  const config =
    categoryConfig[data.category] ||
    categoryConfig.case;

  const Icon = config.icon;

  return (
    <div className="flex h-full min-h-[300px] flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">

      {/* ==================================================
          HEADER
      ================================================== */}

      <div
        className={`
          border-b
          ${config.border}
          ${config.bg}
          p-4
        `}
      >
        <div className="flex items-start justify-between gap-3">

          <div className="flex min-w-0 items-center gap-3">

            <div
              className={`
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-lg
                ${config.bg}
                ${config.color}
              `}
            >
              <Icon size={19} />
            </div>

            <div className="min-w-0">

              <p
                className={`
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-wider
                  ${config.color}
                `}
              >
                {config.label}
              </p>

              <h2 className="mt-0.5 truncate text-sm font-semibold text-white">
                {data.title}
              </h2>

            </div>
          </div>

          <button
            type="button"
            className="rounded-md p-1 text-zinc-600 transition hover:bg-zinc-800 hover:text-zinc-300"
            onClick={() => {
              // The parent controls selection.
              // This button intentionally does nothing
              // until we add an explicit close callback.
            }}
          >
            <X size={15} />
          </button>

        </div>
      </div>

      {/* ==================================================
          CONTENT
      ================================================== */}

      <div className="flex-1 overflow-y-auto p-4">

        {/* Basic information */}

        <Section title="Information">

          <InfoRow
            label="Type"
            value={config.label}
          />

          {data.subtitle && (
            <InfoRow
              label="Details"
              value={data.subtitle}
            />
          )}

          {data.status && (
            <InfoRow
              label="Status"
              value={data.status}
              valueClassName="text-green-400"
            />
          )}

          {data.priority && (
            <InfoRow
              label="Priority"
              value={data.priority}
              valueClassName={
                data.priority === "Critical"
                  ? "text-red-400"
                  : "text-amber-400"
              }
            />
          )}

          {data.risk && (
            <InfoRow
              label="Risk"
              value={data.risk}
              valueClassName="text-red-400"
            />
          )}

        </Section>

        {/* Case information */}

        {data.caseId && (
          <Section title="Case">

            <InfoRow
              label="Case ID"
              value={data.caseId}
            />

            {data.categoryName && (
              <InfoRow
                label="Category"
                value={data.categoryName}
              />
            )}

          </Section>
        )}

        {/* Suspect information */}

        {data.aliases?.length > 0 && (
          <Section title="Aliases">

            <div className="flex flex-wrap gap-1.5">

              {data.aliases.map((alias) => (
                <span
                  key={alias}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-300"
                >
                  {alias}
                </span>
              ))}

            </div>

          </Section>
        )}

        {data.evidenceLinked !== undefined && (
          <Section title="Evidence">

            <InfoRow
              label="Linked Evidence"
              value={`${data.evidenceLinked} items`}
            />

          </Section>
        )}

        {/* Evidence information */}

        {data.uploadedBy && (
          <Section title="Evidence Details">

            <InfoRow
              label="Uploaded By"
              value={data.uploadedBy}
            />

            {data.dateAdded && (
              <InfoRow
                label="Date Added"
                value={data.dateAdded}
              />
            )}

          </Section>
        )}

        {/* Timeline information */}

        {data.officer && (
          <Section title="Event Details">

            <InfoRow
              label="Officer"
              value={data.officer}
            />

            {data.date && (
              <InfoRow
                label="Date"
                value={data.date}
              />
            )}

            {data.time && (
              <InfoRow
                label="Time"
                value={data.time}
              />
            )}

          </Section>
        )}

        {/* Department */}

        {data.department && (
          <Section title="Assignment">

            <InfoRow
              label="Department"
              value={data.department}
            />

            {data.collaboratingUnits?.length > 0 && (
              <div className="mt-3">

                <p className="mb-2 text-[11px] font-medium text-zinc-500">
                  Collaborating Units
                </p>

                <div className="space-y-1.5">

                  {data.collaboratingUnits.map(
                    (unit) => (
                      <div
                        key={unit}
                        className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-2 text-xs text-zinc-300"
                      >
                        {unit}
                      </div>
                    )
                  )}

                </div>

              </div>
            )}

          </Section>
        )}

        {/* Description */}

        {data.description && (
          <Section title="Description">

            <p className="text-xs leading-5 text-zinc-400">
              {data.description}
            </p>

          </Section>
        )}

        {/* Summary */}

        {data.summary && (
          <Section title="Summary">

            <p className="text-xs leading-5 text-zinc-400">
              {data.summary}
            </p>

          </Section>
        )}

        {/* Last updated */}

        {data.lastUpdated && (
          <div className="mt-5 border-t border-zinc-800 pt-4">

            <p className="text-[10px] text-zinc-600">
              Last updated
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              {data.lastUpdated}
            </p>

          </div>
        )}

      </div>
    </div>
  );
}

// ======================================================
// SECTION
// ======================================================

function Section({ title, children }) {
  return (
    <div className="border-b border-zinc-800 py-4 first:pt-0 last:border-b-0">

      <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
        {title}
      </h3>

      {children}

    </div>
  );
}

// ======================================================
// INFO ROW
// ======================================================

function InfoRow({
  label,
  value,
  valueClassName = "text-zinc-200",
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-1.5">

      <span className="shrink-0 text-xs text-zinc-600">
        {label}
      </span>

      <span
        className={`text-right text-xs font-medium ${valueClassName}`}
      >
        {value}
      </span>

    </div>
  );
}
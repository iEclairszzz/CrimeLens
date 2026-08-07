// src/components/Network/DetailsPanel.jsx

export default function DetailsPanel({ selectedNode }) {
  if (!selectedNode) {
    return (
      <div className="flex h-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-center text-sm text-zinc-500">
          Select a node to view details.
        </p>
      </div>
    );
  }

  const data = selectedNode.data;

  return (
    <div className="h-full overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900">
      <div className="border-b border-zinc-800 p-5">
        <p className="text-xs uppercase tracking-widest text-zinc-500">
          {data.category}
        </p>

        <h2 className="mt-1 text-2xl font-bold text-white">
          {data.title}
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
          {data.subtitle}
        </p>
      </div>

      <div className="space-y-5 p-5">
        {Object.entries(data)
          .filter(
            ([key]) =>
              !["title", "subtitle", "category"].includes(key)
          )
          .map(([key, value]) => (
            <div key={key}>
              <p className="mb-1 text-xs uppercase tracking-wide text-zinc-500">
                {key.replace(/([A-Z])/g, " $1")}
              </p>

              <p className="text-sm text-zinc-200">
                {Array.isArray(value)
                  ? value.join(", ")
                  : String(value)}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}
// src/components/Network/NetworkGraph.jsx

import { useMemo, useState, useEffect } from "react";

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import SearchBar from "./SearchBar";
import CustomNode from "./CustomNode";
import CustomEdge from "./CustomEdge";
import DetailsPanel from "./DetailsPanel";

import { buildGraph } from "../../utils/graphUtils";

const nodeTypes = {
  entity: CustomNode,
};

const edgeTypes = {
  relationship: CustomEdge,
};

const filters = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "people",
    label: "People",
  },
  {
    id: "evidence",
    label: "Evidence",
  },
  {
    id: "timeline",
    label: "Timeline",
  },
];

const categoryGroups = {
  officer: "people",
  suspect: "people",
  witness: "people",

  evidence: "evidence",

  timeline: "timeline",

  case: "case",
};

export default function NetworkGraph({ caseData }) {
  const [selectedNode, setSelectedNode] = useState(null);

  const [search, setSearch] = useState("");

  const [activeFilter, setActiveFilter] =
    useState("all");

  const [reactFlowInstance, setReactFlowInstance] =
    useState(null);

  const graph = useMemo(
    () => buildGraph(caseData),
    [caseData]
  );

  const [nodes, setNodes, onNodesChange] =
    useNodesState(graph.nodes);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState(graph.edges);

  // ====================================================
  // UPDATE GRAPH WHEN CASE CHANGES
  // ====================================================

  useEffect(() => {
    setNodes(graph.nodes);
    setEdges(graph.edges);

    setSelectedNode(null);
    setSearch("");
    setActiveFilter("all");
  }, [graph, setNodes, setEdges]);

  // ====================================================
  // HIGHLIGHT CONNECTIONS
  // ====================================================

  function highlightConnections(clickedNode) {
    const connectedIds = new Set();

    connectedIds.add(clickedNode.id);

    edges.forEach((edge) => {
      if (edge.source === clickedNode.id) {
        connectedIds.add(edge.target);
      }

      if (edge.target === clickedNode.id) {
        connectedIds.add(edge.source);
      }
    });

    setNodes((nds) =>
      nds.map((node) => ({
        ...node,

        style: {
          ...node.style,

          opacity: connectedIds.has(node.id)
            ? 1
            : 0.25,
        },
      }))
    );

    setEdges((eds) =>
      eds.map((edge) => {
        const connected =
          edge.source === clickedNode.id ||
          edge.target === clickedNode.id;

        return {
          ...edge,

          style: {
            ...edge.style,

            stroke: connected
              ? "var(--graph-edge-active)"
              : "var(--graph-edge)",

            strokeWidth: connected
              ? 3
              : 2,

            opacity: connected
              ? 1
              : 0.15,
          },
        };
      })
    );

    setSelectedNode(clickedNode);
  }

  // ====================================================
  // RESET HIGHLIGHT
  // ====================================================

  function resetHighlight() {
    setNodes((nds) =>
      nds.map((node) => ({
        ...node,

        style: {
          ...node.style,

          opacity: 1,
        },
      }))
    );

    setEdges((eds) =>
      eds.map((edge) => ({
        ...edge,

        style: {
          ...edge.style,

          stroke: "var(--graph-edge)",

          strokeWidth: 2,

          opacity: 1,
        },
      }))
    );

    setSelectedNode(null);
  }

  // ====================================================
  // RESET EVERYTHING
  // ====================================================

  function handleReset() {
    setSearch("");

    setActiveFilter("all");

    resetHighlight();

    if (reactFlowInstance) {
      reactFlowInstance.fitView({
        padding: 0.2,
        duration: 500,
      });
    }
  }

  // ====================================================
  // FIT GRAPH
  // ====================================================

  function handleFitView() {
    if (!reactFlowInstance) {
      return;
    }

    reactFlowInstance.fitView({
      padding: 0.2,
      duration: 500,
    });
  }

  // ====================================================
  // SEARCH RESULTS
  // ====================================================

  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return nodes
      .filter((node) => {
        const data = node.data;

        const searchableText = [
          data.title,
          data.subtitle,
          data.category,
          data.categoryName,
          data.status,
          data.risk,
          data.evidenceId,
          data.officer,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(query);
      })
      .slice(0, 8);
  }, [search, nodes]);

  function handleSearchSelect(node) {
    highlightConnections(node);

    if (reactFlowInstance) {
      reactFlowInstance.fitView({
        nodes: [node],
        padding: 0.8,
        duration: 500,
        maxZoom: 1.2,
      });
    }
  }

  // ====================================================
  // FILTERED GRAPH
  // ====================================================

  const filteredNodes = useMemo(() => {
    if (activeFilter === "all") {
      return nodes;
    }

    return nodes.filter((node) => {
      const group =
        categoryGroups[node.data.category];

      // Always keep Case visible
      if (node.data.category === "case") {
        return true;
      }

      return group === activeFilter;
    });
  }, [nodes, activeFilter]);

  const visibleNodeIds = useMemo(
    () =>
      new Set(
        filteredNodes.map((node) => node.id)
      ),
    [filteredNodes]
  );

  const filteredEdges = useMemo(() => {
    return edges.filter(
      (edge) =>
        visibleNodeIds.has(edge.source) &&
        visibleNodeIds.has(edge.target)
    );
  }, [edges, visibleNodeIds]);

  // ====================================================
  // FILTER CHANGE
  // ====================================================

  function handleFilterChange(filter) {
    setActiveFilter(filter);

    setSelectedNode(null);

    resetHighlight();

    // Give React Flow a moment to render
    // the filtered graph before fitting it.
    setTimeout(() => {
      if (reactFlowInstance) {
        reactFlowInstance.fitView({
          padding: 0.2,
          duration: 400,
        });
      }
    }, 50);
  }

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <div className="flex h-[70vh] flex-col gap-3">

      {/* ==================================================
          SEARCH
      ================================================== */}

      <SearchBar
        search={search}
        setSearch={setSearch}
        results={searchResults}
        onSelect={handleSearchSelect}
      />

      {/* ==================================================
          TOOLBAR
      ================================================== */}

      <div className="flex items-center justify-between gap-4">

        {/* FILTERS */}

        <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1">

          {filters.map((filter) => {
            const active =
              activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() =>
                  handleFilterChange(filter.id)
                }
                className={`
                  rounded-md
                  px-3
                  py-1.5
                  text-xs
                  font-medium
                  transition
                  ${
                    active
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }
                `}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* RIGHT SIDE CONTROLS */}

        <div className="flex items-center gap-2">

          {/* NODE COUNT */}

          <div className="hidden rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-500 sm:block">
            <span className="text-zinc-300">
              {filteredNodes.length}
            </span>{" "}
            entities
          </div>

          {/* FIT */}

          <button
            type="button"
            onClick={handleFitView}
            className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
          >
            Fit Graph
          </button>

          {/* RESET */}

          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>

      {/* ==================================================
          GRAPH + DETAILS
      ================================================== */}

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_340px] gap-4">

        {/* GRAPH */}

        <div className="relative min-h-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">

          <ReactFlow
            nodes={filteredNodes}
            edges={filteredEdges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onInit={setReactFlowInstance}
            fitView
            fitViewOptions={{
              padding: 0.2,
              minZoom: 0.4,
              maxZoom: 1.2,
            }}
            minZoom={0.25}
            maxZoom={1.5}
            onNodeClick={(_, node) =>
              highlightConnections(node)
            }
            onPaneClick={resetHighlight}
            proOptions={{
              hideAttribution: true,
            }}
          >

            {/* BACKGROUND */}

            <Background
              gap={24}
              size={1}
              color="var(--graph-grid)"
            />

            {/* MINIMAP */}

            <MiniMap
              pannable
              zoomable
              nodeStrokeWidth={2}
              className="!bg-zinc-900"
            />

            {/* CONTROLS */}

            <div className="absolute bottom-3 left-3 z-[100] flex flex-col overflow-hidden rounded-lg border border-zinc-700 bg-zinc-900 shadow-lg">
  <button
    type="button"
    onClick={() => reactFlowInstance?.zoomIn()}
    className="flex h-9 w-9 items-center justify-center border-b border-zinc-700 text-lg text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
    title="Zoom in"
  >
    +
  </button>

  <button
    type="button"
    onClick={() => reactFlowInstance?.zoomOut()}
    className="flex h-9 w-9 items-center justify-center border-b border-zinc-700 text-lg text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
    title="Zoom out"
  >
    −
  </button>

  <button
    type="button"
    onClick={handleFitView}
    className="flex h-9 w-9 items-center justify-center text-xs text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
    title="Fit graph"
  >
    ⛶
  </button>
</div>

          </ReactFlow>

          {/* GRAPH STATUS */}

          <div className="pointer-events-none absolute bottom-3 left-16 z-10 rounded-md border border-zinc-800 bg-zinc-950/90 px-2.5 py-1.5 text-[10px] text-zinc-500 backdrop-blur">
  Scroll to zoom • Drag to pan • Click a node
</div>
        </div>

        {/* DETAILS PANEL */}

        <DetailsPanel
          selectedNode={selectedNode}
        />
      </div>
    </div>
  );
}

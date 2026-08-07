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

export default function NetworkGraph({ caseData }) {
  const [selectedNode, setSelectedNode] = useState(null);
  const [search, setSearch] = useState("");

  const graph = useMemo(() => buildGraph(caseData), [caseData]);

  const [nodes, setNodes, onNodesChange] = useNodesState(graph.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(graph.edges);

  useEffect(() => {
    setNodes(graph.nodes);
    setEdges(graph.edges);
  }, [graph, setNodes, setEdges]);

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
          opacity: connectedIds.has(node.id) ? 1 : 0.25,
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
            stroke: connected ? "#3b82f6" : "#52525b",
            strokeWidth: connected ? 3 : 2,
            opacity: connected ? 1 : 0.15,
          },
        };
      })
    );

    setSelectedNode(clickedNode);
  }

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
          stroke: "#52525b",
          strokeWidth: 2,
          opacity: 1,
        },
      }))
    );

    setSelectedNode(null);
  }

  // Search nodes
  useEffect(() => {
    if (!search.trim()) {
      resetHighlight();
      return;
    }

    const query = search.toLowerCase();

    const foundNode = nodes.find((node) =>
      node.data.title.toLowerCase().includes(query)
    );

    if (foundNode) {
      highlightConnections(foundNode);
    }
  }, [search]);

  return (
    <div className="flex h-full flex-col gap-4">

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="grid flex-1 grid-cols-[1fr_340px] gap-4">

        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">

          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
            onNodeClick={(_, node) => highlightConnections(node)}
            onPaneClick={resetHighlight}
            proOptions={{ hideAttribution: true }}
          >
            <Background
              gap={24}
              size={1}
              color="#3f3f46"
            />

            <MiniMap
              pannable
              zoomable
              className="!bg-zinc-900"
            />

            <Controls />
          </ReactFlow>

        </div>

        <DetailsPanel selectedNode={selectedNode} />

      </div>
    </div>
  );
}
// src/utils/graphUtils.js

import dagre from "@dagrejs/dagre";

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const NODE_WIDTH = 180;
const NODE_HEIGHT = 70;

function getLayoutedElements(nodes, edges) {
  dagreGraph.setGraph({
    rankdir: "TB", // Top -> Bottom
    ranksep: 120,
    nodesep: 80,
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, {
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
    });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const position = dagreGraph.node(node.id);

    return {
      ...node,
      position: {
        x: position.x - NODE_WIDTH / 2,
        y: position.y - NODE_HEIGHT / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}

export function buildGraph(caseData) {
  const nodes = [];
  const edges = [];

  if (!caseData) {
    return { nodes, edges };
  }

  // ====================================================
  // CASE
  // ====================================================

  const caseId = `case-${caseData.id}`;

  nodes.push({
    id: caseId,
    type: "entity",
    data: {
    category: "case",

    title: caseData.title,

    subtitle: caseData.caseId,

    priority: caseData.priority,

    status: caseData.status,

    categoryName: caseData.category,

    summary: caseData.summary,
},
  });

  // ====================================================
  // LEAD DETECTIVE
  // ====================================================

  if (caseData.assignedPersonnel?.leadDetective) {
    const officerId = "lead-detective";

    nodes.push({
      id: officerId,
      type: "entity",
      data: {
    category: "officer",
    title: caseData.assignedPersonnel.leadDetective,
    subtitle: "Lead Detective",

    department: caseData.assignedPersonnel.department,
    collaboratingUnits:
      caseData.assignedPersonnel.collaboratingUnits,
},
    });

    edges.push({
      id: "edge-lead-case",
      source: officerId,
      target: caseId,
      type: "relationship",
      label: "Assigned",
    });
  }

  // ====================================================
  // SUSPECTS
  // ====================================================

  caseData.suspects?.forEach((suspect) => {
    const suspectId = `suspect-${suspect.id}`;

    nodes.push({
      id: suspectId,
      type: "entity",
      data: {
    category: "suspect",
    title: suspect.name,
    subtitle: suspect.role,

    risk: suspect.risk,
    status: suspect.status,
    aliases: suspect.aliases,
    evidenceLinked: suspect.evidenceLinked,
    lastUpdated: suspect.lastUpdated,
},
    });

    edges.push({
      id: `edge-${caseId}-${suspectId}`,
      source: caseId,
      target: suspectId,
      type: "relationship",
      label: "Suspect",
    });
  });

  // ====================================================
  // EVIDENCE
  // ====================================================

  caseData.evidence?.forEach((item) => {
    const evidenceId = `evidence-${item.id}`;

    nodes.push({
      id: evidenceId,
      type: "entity",
      data: {
    category: "evidence",
    title: item.title,
    subtitle: item.type,

    status: item.status,
    uploadedBy: item.uploadedBy,
    dateAdded: item.dateAdded,
},
    });

    edges.push({
      id: `edge-${caseId}-${evidenceId}`,
      source: caseId,
      target: evidenceId,
      type: "relationship",
      label: "Evidence",
    });
  });

  // ====================================================
  // TIMELINE
  // ====================================================

  caseData.timeline?.forEach((event) => {
    const timelineId = `timeline-${event.id}`;

    nodes.push({
      id: timelineId,
      type: "entity",
      data: {
    category: "timeline",
    title: event.title,
    subtitle: event.type,

    officer: event.officer,
    date: event.date,
    time: event.time,
    description: event.description,
},
    });

    edges.push({
      id: `edge-${caseId}-${timelineId}`,
      source: caseId,
      target: timelineId,
      type: "relationship",
      label: "Timeline",
    });
  });

  // ====================================================
  // AUTO LAYOUT
  // ====================================================

  return getLayoutedElements(nodes, edges);
}
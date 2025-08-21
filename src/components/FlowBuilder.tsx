import React, { useCallback, useRef, useState, useMemo, useEffect } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  useEdgesState,
  useNodesState,
  ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";

import type { Node, Edge, Connection } from "reactflow";

// custom components we made
import TextNode from "./nodes/TextNode";
import NodesPanel from "./panels/NodesPanel";
import SettingsPanel from "./panels/SettingsPanel";
import { validateFlow } from "../utils/validation";

// map node types → right now we only have "text"
const nodeTypes = { text: TextNode };
const dndType = "application/reactflow"; // used for drag & drop

function Canvas() {
  // 🧱 State to hold nodes + edges
  const [nodes, setNodes, onNodesChange] = useNodesState<Node<{ label: string }>>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // 🎯 UI feedback state
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // refs for DOM and node ids
  const canvasRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1); // keeps generating unique IDs

  // 🧭 derived state: which node is currently selected?
  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) ?? null,
    [nodes, selectedId]
  );

  // clear both error & success messages
  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  // auto-dismiss messages after 3s
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        clearMessages();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // 🎯 When you drop something from NodesPanel onto the canvas
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData(dndType);
      if (!type) return;

      // calculate mouse position relative to canvas
      const bounds = canvasRef.current?.getBoundingClientRect();
      if (!bounds) return;

      const position = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };

      // create new node
      const newNode: Node<{ label: string }> = {
        id: `${idRef.current++}`,
        type,
        position,
        data: { label: "Text message" }, // default label
      };

      // add node to state
      setNodes((nds) => nds.concat(newNode));
      setSelectedId(newNode.id);
    },
    [setNodes]
  );

  // allow drag-over to show "move" effect
  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  // ➡️ When connecting edges between nodes
  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => {
        // custom rule: only 1 outgoing edge per handle
        const alreadyHasOut = eds.some(
          (e) =>
            e.source === connection.source &&
            e.sourceHandle === connection.sourceHandle
        );
        if (alreadyHasOut) {
          setError("Only one outgoing edge allowed per source handle.");
          return eds;
        }
        return addEdge(connection, eds);
      });
    },
    [setEdges]
  );

  // ✏️ Update node text when edited in SettingsPanel
  const updateText = (text: string) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === selectedId ? ({ ...n, data: { label: text } } as Node<{ label: string }>) : n
      )
    );
  };

  // 💾 Validate + Save flow to localStorage
  const saveFlow = () => {
    clearMessages();
    const result = validateFlow(nodes, edges);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    localStorage.setItem("bitespeed-flow", JSON.stringify({ nodes, edges }));
    setSuccess("Flow saved ✅");
  };

  // 🖼️ Layout: 3 panels → NodesPanel (left) | Canvas (middle) | SettingsPanel (right)
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: window.innerWidth < 768 ? "1fr" : "200px 1fr 280px",
        gridTemplateRows: window.innerWidth < 768 ? "200px 1fr 200px" : "1fr",
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* left side: available nodes to drag */}
      <NodesPanel />

      {/* center: main flow builder canvas */}
      <div
        ref={canvasRef}
        style={{
          background: "#f3f4f6",
          width: "100%",
          height: "100%",
          position: "relative",
        }}
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        {/* small notification popup for error/success */}
        {(error || success) && (
          <div
            style={{
              position: "absolute",
              top: 20,
              left: "50%",
              transform: "translateX(-50%)",
              padding: "10px 16px",
              borderRadius: 8,
              background: error ? "#fee2e2" : "#dcfce7",
              color: error ? "#b91c1c" : "#166534",
              fontWeight: 500,
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              zIndex: 10,
            }}
          >
            {error || success}
          </div>
        )}

        {/* ReactFlow playground */}
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(_, node) => setSelectedId(node.id)}
          onPaneClick={() => setSelectedId(null)}
          fitView
          style={{ width: "100%", height: "100%" }}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      {/* right side: settings for selected node */}
      <SettingsPanel
        selected={selectedNode}
        onChange={updateText}
        onSave={saveFlow}
        error={error}
        success={success}
      />
    </div>
  );
}

// 📦 Export wrapped in ReactFlowProvider → required for context to work
export default function FlowBuilder() {
  return (
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>
  );
}

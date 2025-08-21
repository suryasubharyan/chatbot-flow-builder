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

// custom components
import TextNode from "./nodes/TextNode";
import NodesPanel from "./panels/NodesPanel";
import SettingsPanel from "./panels/SettingsPanel";
import { validateFlow } from "../utils/validation";

// ✅ Define node/edge data types
type TextNodeData = { label: string };
type FlowNode = Node<TextNodeData>;
type FlowEdge = Edge;

// map node types
const nodeTypes = { text: TextNode };
const dndType = "application/reactflow";

function Canvas() {
  // 🧱 State
  const [nodes, setNodes, onNodesChange] = useNodesState<TextNodeData>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<FlowEdge>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const canvasRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  // 🧭 derived state
  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) ?? null,
    [nodes, selectedId]
  );

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => clearMessages(), 3000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // 🎯 Drop new node
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData(dndType);
      if (!type) return;

      const bounds = canvasRef.current?.getBoundingClientRect();
      if (!bounds) return;

      const position = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };

      const newNode: FlowNode = {
        id: `${idRef.current++}`,
        type,
        position,
        data: { label: "Text message" },
      };

      setNodes((nds) => [...nds, newNode]);
      setSelectedId(newNode.id);
    },
    [setNodes]
  );

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  // ➡️ Edge connection
  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => {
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

  // ✏️ Update node text
  const updateText = (text: string) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === selectedId ? { ...n, data: { label: text } } : n
      )
    );
  };

  // 💾 Save flow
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

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          window.innerWidth < 768 ? "1fr" : "200px 1fr 280px",
        gridTemplateRows: window.innerWidth < 768 ? "200px 1fr 200px" : "1fr",
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <NodesPanel />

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

export default function FlowBuilder() {
  return (
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>
  );
}

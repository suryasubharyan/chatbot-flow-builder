import { Handle, Position } from "reactflow";

// 👇 This is our custom "TextNode" component for React Flow.
// Think of it as one draggable block in the flowchart where we can show/edit text.
export default function TextNode({ data }: { data: { label: string } }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",              // light border to separate the node
        borderRadius: 12,                      // rounded corners for a clean look
        padding: 12,                           // space inside the node
        background: "white",                   // white background (looks like a card)
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",// soft shadow for depth
        minWidth: 180,                         // ensures a minimum width so text fits
      }}
    >
      {/* The main text inside the node.
          - If user has typed something, show that.
          - If not, fallback to "Text message". */}
      <div style={{ fontWeight: 600 }}>{data.label || "Text message"}</div>

      {/* 🎯 "Target handle" = where incoming connections attach.
          Placed on the LEFT side of the node. 
          You can think of it as "input". */}
      <Handle type="target" position={Position.Left} id="t" />

      {/* 🚀 "Source handle" = where outgoing connections start.
          Placed on the RIGHT side of the node. 
          This is like the "output". 
          We only allow 1 outgoing edge (rule enforced elsewhere). */}
      <Handle type="source" position={Position.Right} id="s" />
    </div>
  );
}

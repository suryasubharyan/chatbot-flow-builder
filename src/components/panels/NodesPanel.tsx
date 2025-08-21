import React from "react";

// This is the "drag and drop" MIME type that React Flow expects.
// It’s how we tell the canvas: "Hey, I’m dragging a React Flow node!"
const dndType = "application/reactflow";

// 🎨 The NodesPanel is basically the "toolbox" on the left side.
// From here, users can pick node types (e.g., Text Node) and drag them onto the canvas.
export default function NodesPanel() {
  // 👇 This function runs when a drag operation starts.
  // - We attach the nodeType (like "text") to the event.
  // - Later, when the drop happens on the canvas, we can read this data
  //   and know what kind of node to create.
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData(dndType, nodeType); // store the node type
    event.dataTransfer.effectAllowed = "move";     // cursor shows "move" effect
  };

  return (
    <div
      style={{
        width: 200,                 // fixed panel width
        borderRight: "1px solid #ddd", // subtle separator from canvas
        padding: 10,                // breathing room
        background: "#f9f9f9",      // light grey background for contrast
      }}
    >
      {/* Title of the panel */}
      <h3 style={{ margin: 0, fontWeight: 700 }}>Nodes</h3>

      {/* One draggable item: "Text Node"
          - It’s styled like a button/card
          - When dragged, it triggers onDragStart with type="text" */}
      <div
        style={{
          padding: "8px 12px",
          marginTop: 12,
          border: "1px dashed #999", // dashed border = looks draggable
          borderRadius: 6,
          cursor: "grab",            // cursor changes to grab hand
          background: "#fff",        // white card look
        }}
        onDragStart={(e) => onDragStart(e, "text")}
        draggable
      >
        ➕ Text Node
      </div>
    </div>
  );
}

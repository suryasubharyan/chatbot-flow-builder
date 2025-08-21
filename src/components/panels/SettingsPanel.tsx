import type { Node } from "reactflow";

// 📝 Props that SettingsPanel expects
// - selected: the node currently clicked/selected on the canvas
// - onChange: callback to update a node’s label text
// - onSave: callback to save the whole flow to localStorage
// - error / success: feedback messages to guide the user
type Props = {
  selected: Node<{ label: string }> | null;
  onChange: (text: string) => void;
  onSave: () => void;
  error: string;
  success: string;
};

// ⚙️ The SettingsPanel is basically the "right-side inspector".
// Think of it like Figma/Notion sidebars → whenever you select something,
// its details appear here for editing.
export default function SettingsPanel({
  selected,
  onChange,
  onSave,
  error,
  success,
}: Props) {
  return (
    <div
      style={{
        width: 280,                    // fixed width sidebar
        borderLeft: "1px solid #ddd",  // separates from canvas
        padding: 12,
        background: "#fafafa",         // light grey background
      }}
    >
      <h3 style={{ marginTop: 0, fontWeight: 700 }}>Settings</h3>

      {/* If a node is selected → show its editable input */}
      {selected ? (
        <>
          <label style={{ fontSize: 12, color: "#555" }}>Text message</label>
          <input
            value={selected.data.label}          // show node’s current text
            onChange={(e) => onChange(e.target.value)} // update on typing
            style={{
              width: "100%",
              border: "1px solid #ccc",
              borderRadius: 6,
              padding: "8px",
              marginBottom: 12,
            }}
          />
        </>
      ) : (
        // If nothing is selected → show a helpful message
        <p style={{ fontSize: 13, color: "#666" }}>
          Select a node to edit its text
        </p>
      )}

      {/* "Save Flow" button → validates & saves to localStorage */}
      <button
        onClick={onSave}
        style={{
          background: "#111827", // dark gray/black
          color: "white",
          border: "none",
          borderRadius: 6,
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        Save Flow
      </button>

      {/* Error message box (red) */}
      {error && (
        <div
          style={{
            marginTop: 10,
            background: "#fee2e2", // light red background
            padding: 8,
            borderRadius: 6,
            color: "#b91c1c",      // dark red text
          }}
        >
          {error}
        </div>
      )}

      {/* Success message box (green) */}
      {success && (
        <div
          style={{
            marginTop: 10,
            background: "#dcfce7", // light green background
            padding: 8,
            borderRadius: 6,
            color: "#166534",      // dark green text
          }}
        >
          {success}
        </div>
      )}
    </div>
  );
}

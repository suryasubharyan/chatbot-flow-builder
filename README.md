# 🚀 Flow Builder (React + TypeScript + React Flow)

A **visual chatbot flow builder** built with **React, TypeScript, and React Flow**.  
This project allows users to drag & drop nodes, connect them with edges, edit their content, and save complete chatbot flows.

---

## 📌 Features

- 🎨 **Drag & Drop Node Panel** → add `Text Nodes` easily to the canvas.  
- 🔗 **Edge Connections** → connect nodes with source/target handles.  
- 📝 **Node Editing** → update node text dynamically via the Settings panel.  
- ⚡ **Validation** → prevents multiple outgoing edges from the same handle.  
- 💾 **Flow Persistence** → save flows to `localStorage` for reloading later.  
- 📱 **Responsive Layout** → 3-column layout (Nodes | Canvas | Settings) on desktop, stacked view on mobile.  
- ✅ **Error & Success Messages** → real-time inline alerts with auto-dismiss.  

---

## 🏗️ Project Flow

+--------------------------------------------------------------+
| Nodes Panel | Canvas | Settings |
| (Drag new nodes) | (React Flow graph) | (Edit node) |
+--------------------------------------------------------------+


1. **Nodes Panel** → Provides draggable items (currently `Text Node`).  
2. **Canvas (React Flow)** → Drop nodes here. You can connect them with edges.  
3. **Settings Panel** → Select a node to edit its label text.  
4. **Save Flow** → Stores `nodes + edges` in browser `localStorage`.  

---

## 📂 Project Structure

src/
├── components/
│ ├── Canvas.tsx # Main flow editor
│ ├── panels/
│ │ ├── NodesPanel.tsx # Sidebar for dragging new nodes
│ │ └── SettingsPanel.tsx # Sidebar for editing + saving
│ └── nodes/
│ └── TextNode.tsx # Custom Text Node component
│
├── utils/
│ └── validation.ts # Flow validation logic
│
└── App.tsx # Entry point with FlowBuilder


---

## ⚙️ Tech Stack

- **React 18 + TypeScript** → frontend framework.  
- **React Flow** → interactive graph editor.  
- **Vite** → fast dev server & build tool.  

---

## 📦 Installation & Setup

```bash
# Clone the repo
git clone https://github.com/your-username/flow-builder.git
cd flow-builder

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

🖥️ Usage

1. Run npm run dev → open http://localhost:5173

2. Drag Text Node from Nodes Panel to canvas.
3. Click a node → edit its text in Settings Panel.

4. Connect nodes using handles.

5.  Click Save Flow → saved to localStorage.

## 📸 Screenshots

### 🏠 Initial Layout
![Initial Layout](public/screenshots/layout.png)

### 🎯 Dragging a Node
![Dragging Node](public/screenshots/drag-node.png)

### ✏️ Editing Node
![Editing Node](public/screenshots/edit-node.png)

### ✅ Saved Flow
![Saved Flow](public/screenshots/save-flow.png)


👨‍💻 Author

Shubham Thakur
📧 suryasubharyan@gmail.com


// src/utils/validation.ts
import type { Node, Edge } from "reactflow";

export type ValidationResult =
  | { ok: true }
  | { ok: false; message: string };

function isEmpty(text: string | undefined | null) {
  return !text || text.trim().length === 0;
}

/**
 * Validates the flow according to the PSF:
 * 1) Only ONE entry node (node with no incoming edges) is allowed when there are > 1 nodes.
 * 2) Each source handle may have ONLY ONE outgoing edge.
 * 3) Text nodes must have a non-empty label.
 */
export function validateFlow(
  nodes: Node<{ label: string }>[] = [],
  edges: Edge[] = []
): ValidationResult {
  // (3) Non-empty text for all text nodes
  const emptyLabel = nodes.find((n) => isEmpty(n.data?.label));
  if (emptyLabel) {
    return {
      ok: false,
      message: "All message nodes must have non-empty text.",
    };
  }

  // Build incoming map
  const incoming = new Map<string, number>();
  nodes.forEach((n) => incoming.set(n.id, 0));
  edges.forEach((e) => {
    if (e.target) incoming.set(e.target, (incoming.get(e.target) ?? 0) + 1);
  });

  // (1) Only one entry node (no incoming edges) when multiple nodes exist
  if (nodes.length > 1) {
    const entryNodes = nodes.filter((n) => (incoming.get(n.id) ?? 0) === 0);
    if (entryNodes.length > 1) {
      return {
        ok: false,
        message:
          "Flow invalid: more than one node has no incoming connection. Only one entry node is allowed.",
      };
    }
  }

  // (2) Only one outgoing edge per source handle
  const bySourceHandle = new Map<string, number>();
  for (const e of edges) {
    const key = `${e.source ?? ""}::${e.sourceHandle ?? "default"}`;
    bySourceHandle.set(key, (bySourceHandle.get(key) ?? 0) + 1);
    if ((bySourceHandle.get(key) ?? 0) > 1) {
      return {
        ok: false,
        message:
          "Only one outgoing edge is allowed per source handle. Remove extra connections and try again.",
      };
    }
  }

  return { ok: true };
}

"use client"

import type { Node } from "reactflow"

interface NodeTooltipProps {
  hoveredNode: string | null
  nodes: Node[]
}

export default function NodeTooltip({ hoveredNode, nodes }: NodeTooltipProps) {
  const node = nodes.find((n) => n.id === hoveredNode)

  if (!node) return null

  return (
    <div
      className="absolute bottom-4 left-4 bg-slate-900 dark:bg-slate-700 text-white px-3 py-2 rounded-lg text-sm font-mono z-50 max-w-xs pointer-events-none"
      style={{
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
      }}
    >
      <div className="font-semibold text-blue-300">Path:</div>
      <div className="break-words">{node.data.path}</div>
      {node.data.value !== undefined && (
        <>
          <div className="font-semibold text-blue-300 mt-2">Value:</div>
          <div className="break-words">
            {typeof node.data.value === "string"
              ? `"${node.data.value}"`
              : String(node.data.value)}
          </div>
        </>
      )}
    </div>
  )
}

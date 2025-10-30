"use client"

import { Handle, Position } from "reactflow"

interface TreeNodeProps {
  data: {
    label: string
    type: "object" | "array" | "primitive"
    value?: any
    path: string
    isHighlighted?: boolean
    isHovered?: boolean
    onCopyPath?: (nodeId: string) => void
    onHover?: (nodeId: string | null) => void
  }
  id: string
}

export default function TreeNode({ data, id }: TreeNodeProps) {
  const getNodeColor = () => {
    if (data.isHighlighted) return "bg-yellow-300 dark:bg-yellow-500"
    if (data.type === "object")
      return "bg-blue-100 dark:bg-blue-900 border-blue-400 dark:border-blue-600"
    if (data.type === "array")
      return "bg-green-100 dark:bg-green-900 border-green-400 dark:border-green-600"
    return "bg-orange-100 dark:bg-orange-900 border-orange-400 dark:border-orange-600"
  }

  const getTextColor = () => {
    if (data.isHighlighted) return "text-yellow-900"
    if (data.type === "object") return "text-blue-900 dark:text-blue-100"
    if (data.type === "array") return "text-green-900 dark:text-green-100"
    return "text-orange-900 dark:text-orange-100"
  }

  return (
    <div
      className={`px-3 py-2 rounded-lg border-2 cursor-pointer transition-all ${getNodeColor()} ${getTextColor()} shadow-md hover:shadow-lg`}
      onMouseEnter={() => data.onHover?.(id)}
      onMouseLeave={() => data.onHover?.(null)}
      onClick={() => data.onCopyPath?.(id)}
      title="Click to copy path"
    >
      <Handle type="target" position={Position.Top} />
      <div className="font-semibold text-sm whitespace-nowrap">
        {data.label}
      </div>
      {data.value !== undefined && (
        <div className="text-xs opacity-75 whitespace-nowrap">
          {typeof data.value === "string"
            ? `"${data.value.substring(0, 20)}${
                data.value.length > 20 ? "..." : ""
              }"`
            : String(data.value).substring(0, 20)}
        </div>
      )}
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

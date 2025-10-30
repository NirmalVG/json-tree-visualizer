"use client"

import { Handle, Position } from "reactflow"
import { useState } from "react"

interface CustomNodeProps {
  data: {
    label: string
    path: string
    type: string
    isHighlighted: boolean
  }
}

export default function CustomNode({ data }: CustomNodeProps) {
  const [showTooltip, setShowTooltip] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyPath = () => {
    navigator.clipboard.writeText(data.path)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <Handle type="target" position={Position.Top} />
      <div
        onClick={handleCopyPath}
        className="px-4 py-2 rounded-lg text-white font-semibold text-sm cursor-pointer hover:shadow-lg transition-shadow whitespace-nowrap"
      >
        {data.label}
      </div>
      <Handle type="source" position={Position.Bottom} />

      {showTooltip && (
        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap z-50 pointer-events-none">
          <div className="font-mono text-xs">{data.path}</div>
          <div className="text-xs text-slate-300 mt-1">Click to copy</div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
        </div>
      )}

      {copied && (
        <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-2 py-1 rounded text-xs whitespace-nowrap z-50">
          Copied!
        </div>
      )}
    </div>
  )
}

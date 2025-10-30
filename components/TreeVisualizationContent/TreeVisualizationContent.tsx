"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactElement,
} from "react"
import {
  generateTreeNodes,
  calculatePositions,
  type TreeNode,
} from "@/lib/tree-generator"

interface TreeVisualizationContentProps {
  data: any
  isDarkMode: boolean
  highlightedPath: string | null
  hoveredNode: string | null
  setHoveredNode: (nodeId: string | null) => void
}

export default function TreeVisualizationContent({
  data,
  isDarkMode,
  highlightedPath,
  hoveredNode,
  setHoveredNode,
}: TreeVisualizationContentProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [tree, setTree] = useState<TreeNode | null>(null)
  const [scale, setScale] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const generatedTree = generateTreeNodes(data)
    const positionedTree = calculatePositions(generatedTree)
    setTree(positionedTree)
  }, [data])

  useEffect(() => {
    if (tree) {
      const bounds = getTreeBounds(tree)
      const centerX = -(bounds.minX + bounds.maxX) / 2
      const centerY = -bounds.minY
      setPan({ x: centerX + 400, y: centerY + 80 })
    }
  }, [tree])

  const handleZoom = useCallback((direction: "in" | "out" | "fit") => {
    if (direction === "in") {
      setScale((s) => Math.min(s + 0.2, 3))
    } else if (direction === "out") {
      setScale((s) => Math.max(s - 0.2, 0.5))
    } else {
      setScale(1)
      setPan({ x: 0, y: 0 })
    }
  }, [])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 2 || e.ctrlKey) {
      setIsDragging(true)
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => setIsDragging(false)

  const renderNode = (
    node: TreeNode,
    parentX?: number,
    parentY?: number
  ): ReactElement[] => {
    const elements: ReactElement[] = []
    const x = node.x || 0
    const y = node.y || 0
    const isHighlighted = highlightedPath === node.path
    const isHovered = hoveredNode === node.id

    if (parentX !== undefined && parentY !== undefined) {
      elements.push(
        <line
          key={`line-${node.id}`}
          x1={parentX}
          y1={parentY + 25}
          x2={x}
          y2={y - 25}
          stroke={isDarkMode ? "#94a3b8" : "#cbd5e1"}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )
    }

    const nodeWidth = 80
    const nodeHeight = 40

    let fillColor = "#60a5fa" // object
    if (node.type === "array") fillColor = "#34d399"
    if (node.type === "primitive") fillColor = "#facc15"
    if (isHighlighted) fillColor = "#ec4899"

    elements.push(
      <g
        key={`node-${node.id}`}
        onMouseEnter={() => setHoveredNode(node.id)}
        onMouseLeave={() => setHoveredNode(null)}
        onClick={() => {
          navigator.clipboard.writeText(node.path)
          alert(`Copied: ${node.path}`)
        }}
        className="cursor-pointer transition-all"
      >
        <rect
          x={x - nodeWidth / 2}
          y={y - nodeHeight / 2}
          width={nodeWidth}
          height={nodeHeight}
          rx="10"
          fill={fillColor}
          stroke={isHighlighted ? "#fff" : "none"}
          strokeWidth={2}
          opacity={isHovered ? 1 : 0.9}
        />
        <text
          x={x}
          y={y + 3}
          textAnchor="middle"
          fontSize="12"
          fill="#fff"
          fontWeight="600"
          className="select-none pointer-events-none"
        >
          {node.label}
        </text>
      </g>
    )

    node.children.forEach((child) => {
      elements.push(...renderNode(child, x, y))
    })

    return elements
  }

  if (!tree) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-500 dark:text-slate-400">
        Loading tree...
      </div>
    )
  }

  const bounds = getTreeBounds(tree)
  const svgWidth = (bounds.maxX - bounds.minX + 400) * scale
  const svgHeight = (bounds.maxY - bounds.minY + 300) * scale

  return (
    <div
      ref={containerRef}
      className="w-full h-full overflow-hidden bg-white dark:bg-slate-800 relative"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
    >
      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10 flex gap-2 bg-white dark:bg-slate-800 rounded-lg shadow-md p-2 border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => handleZoom("in")}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
          title="Zoom In"
        >
          +
        </button>
        <button
          onClick={() => handleZoom("out")}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
          title="Zoom Out"
        >
          −
        </button>
        <button
          onClick={() => handleZoom("fit")}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-sm"
          title="Fit View"
        >
          ⊡
        </button>
      </div>

      {/* SVG Tree */}
      <svg
        width={svgWidth}
        height={svgHeight}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
          transformOrigin: "0 0",
          transition: isDragging ? "none" : "transform 0.2s ease-out",
        }}
      >
        {renderNode(tree)}
      </svg>
    </div>
  )
}

function getTreeBounds(
  node: TreeNode,
  bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 }
): typeof bounds {
  const x = node.x || 0
  const y = node.y || 0
  bounds.minX = Math.min(bounds.minX, x)
  bounds.maxX = Math.max(bounds.maxX, x)
  bounds.minY = Math.min(bounds.minY, y)
  bounds.maxY = Math.max(bounds.maxY, y)
  node.children.forEach((child) => getTreeBounds(child, bounds))
  return bounds
}

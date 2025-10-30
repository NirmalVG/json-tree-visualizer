"use client"

import { useEffect, useState } from "react"
import ReactFlow, {
  type Node,
  type Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
} from "reactflow"
// @ts-ignore: CSS module declaration missing for reactflow/dist/style.css
import "reactflow/dist/style.css"
import { generateTreeNodes, type TreeNode } from "@/lib/tree-generator"
import CustomNode from "../CustomNode/CustomNode"

interface TreeCanvasProps {
  data: any
  isDarkMode: boolean
  highlightedPath: string | null
}

const nodeTypes = {
  custom: CustomNode,
}

const HORIZONTAL_SPACING = 180
const VERTICAL_SPACING = 100

function TreeCanvasInner({
  data,
  isDarkMode,
  highlightedPath,
}: TreeCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const { fitView } = useReactFlow()
  const [searchMessage, setSearchMessage] = useState("")

  useEffect(() => {
    if (!data) return

    const treeRoot = generateTreeNodes(data)

    let xOffset = 0
    const flowNodes: Node[] = []
    const flowEdges: Edge[] = []

    // Recursive layout algorithm for a proper tree structure
    function layoutTree(node: TreeNode, depth = 0): number {
      if (node.children.length === 0) {
        const x = xOffset * HORIZONTAL_SPACING
        const y = depth * VERTICAL_SPACING
        node.x = x
        node.y = y
        xOffset++
        return x
      }

      const childXs = node.children.map((child) => layoutTree(child, depth + 1))
      const avgX = (Math.min(...childXs) + Math.max(...childXs)) / 2
      node.x = avgX
      node.y = depth * VERTICAL_SPACING
      return avgX
    }

    layoutTree(treeRoot)

    // Convert TreeNodes into React Flow nodes and edges
    function traverseTree(node: TreeNode, parentId?: string) {
      const nodeColor = getNodeColor(node.type)
      const isHighlighted = highlightedPath && node.path === highlightedPath

      flowNodes.push({
        id: node.id,
        data: {
          label: node.label,
          path: node.path,
          type: node.type,
          isHighlighted,
        },
        position: { x: node.x || 0, y: node.y || 0 },
        type: "custom",
        style: {
          background: isHighlighted ? "#fbbf24" : nodeColor,
          border: isHighlighted ? "3px solid #f59e0b" : "2px solid #e5e7eb",
        },
      })

      if (parentId) {
        flowEdges.push({
          id: `${parentId}-${node.id}`,
          source: parentId,
          target: node.id,
          type: "smoothstep",
          animated: false,
        })
      }

      node.children.forEach((child) => traverseTree(child, node.id))
    }

    traverseTree(treeRoot)
    setNodes(flowNodes)
    setEdges(flowEdges)

    // Handle highlight search logic
    if (highlightedPath) {
      const matchedNode = flowNodes.find((n) => n.data.path === highlightedPath)
      if (matchedNode) {
        setSearchMessage("Match found")
        setTimeout(() => setSearchMessage(""), 2000)
        setTimeout(() => {
          fitView({ nodes: [matchedNode], padding: 0.5, duration: 800 })
        }, 200)
      } else {
        setSearchMessage("No match found")
        setTimeout(() => setSearchMessage(""), 2000)
      }
    }
  }, [data, highlightedPath, fitView])

  const getNodeColor = (type: string) => {
    switch (type) {
      case "object":
      case "array":
        return "#2dd4bf"
      case "primitive":
        return "#fbbf24"
      default:
        return "#e5e7eb"
    }
  }

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        panOnScroll
        zoomOnScroll
        nodesDraggable={false}
      >
        <Background color={isDarkMode ? "#334155" : "#e2e8f0"} />
        <Controls />
      </ReactFlow>

      {searchMessage && (
        <div className="absolute top-4 left-4 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold">
          {searchMessage}
        </div>
      )}
    </div>
  )
}

export default function TreeCanvas(props: TreeCanvasProps) {
  return (
    <ReactFlowProvider>
      <TreeCanvasInner {...props} />
    </ReactFlowProvider>
  )
}

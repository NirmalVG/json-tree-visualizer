// /lib/tree-generator.ts

export interface TreeNode {
  id: string
  label: string
  path: string
  type: "object" | "array" | "primitive"
  children: TreeNode[]
  x?: number
  y?: number
}

export function generateTreeNodes(data: any, path = "root"): TreeNode {
  const node: TreeNode = {
    id: path,
    label: path.split(".").pop() || "root",
    path,
    type: Array.isArray(data)
      ? "array"
      : typeof data === "object" && data !== null
      ? "object"
      : "primitive",
    children: [],
  }

  if (typeof data === "object" && data !== null) {
    Object.entries(data).forEach(([key, value]) => {
      node.children.push(generateTreeNodes(value, `${path}.${key}`))
    })
  }

  return node
}

export function calculatePositions(
  node: TreeNode,
  depth = 0,
  xOffset = 0,
  siblingSpacing = 160,
  levelSpacing = 100
): TreeNode {
  if (!node.children.length) {
    node.x = xOffset
    node.y = depth * levelSpacing
    return node
  }

  let currentX = xOffset
  const childrenWithPos = node.children.map((child) => {
    const pos = calculatePositions(
      child,
      depth + 1,
      currentX,
      siblingSpacing,
      levelSpacing
    )
    currentX += siblingSpacing
    return pos
  })

  const minX = Math.min(...childrenWithPos.map((c) => c.x ?? 0))
  const maxX = Math.max(...childrenWithPos.map((c) => c.x ?? 0))
  node.x = (minX + maxX) / 2
  node.y = depth * levelSpacing
  return node
}

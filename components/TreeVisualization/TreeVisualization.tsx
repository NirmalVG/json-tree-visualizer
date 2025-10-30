"use client"

import { useCallback, useState } from "react"
import SearchBar from "../SearchBar/SearchBar"
import TreeCanvas from "../TreeCanvas/TreeCanvas"

interface TreeVisualizationProps {
  data: any
  isDarkMode: boolean
}

export default function TreeVisualization({
  data,
  isDarkMode,
}: TreeVisualizationProps) {
  const [highlightedPath, setHighlightedPath] = useState<string | null>(null)

  const handleSearch = useCallback((path: string) => {
    setHighlightedPath(path)
  }, [])

  return (
    <div className="space-y-4">
      <SearchBar onSearch={handleSearch} />
      <div className="relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-[600px]">
        <TreeCanvas
          data={data}
          isDarkMode={isDarkMode}
          highlightedPath={highlightedPath}
        />
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import JsonInput from "@/components/JsonInput/JsonInput"
import TreeVisualization from "@/components/TreeVisualization/TreeVisualization"
import { parseJSON } from "@/lib/json-parser"

export default function Home() {
  const [jsonData, setJsonData] = useState<any>(null)
  const [error, setError] = useState<string>("")
  const [isDarkMode, setIsDarkMode] = useState(false)

  // ✅ Apply dark mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode)
  }, [isDarkMode])

  const handleVisualize = (input: string) => {
    try {
      const parsed = parseJSON(input)
      setJsonData(parsed)
      setError("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON")
      setJsonData(null)
    }
  }

  const handleReset = () => {
    setJsonData(null)
    setError("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-100 dark:from-slate-950 dark:to-slate-900 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            JSON Tree Visualizer
          </h1>

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="group relative inline-flex items-center gap-2 px-3 py-2 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            aria-label="Toggle dark mode"
          >
            <div className="w-9 h-5 bg-slate-200 dark:bg-slate-700 rounded-full relative transition-all">
              <div
                className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${
                  isDarkMode ? "right-0.5" : "left-0.5"
                }`}
              />
            </div>
            <span className="text-sm text-slate-700 dark:text-slate-300 hidden sm:block">
              {isDarkMode ? "Light" : "Dark"} Mode
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Enter JSON
              </h2>
              <JsonInput
                onVisualize={handleVisualize}
                onReset={handleReset}
                error={error}
              />
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg p-6 h-full">
              {jsonData ? (
                <TreeVisualization data={jsonData} isDarkMode={isDarkMode} />
              ) : (
                <div className="h-96 lg:h-[600px] flex items-center justify-center text-center bg-slate-50 dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 transition-colors">
                  <p className="text-slate-500 dark:text-slate-400 text-base">
                    {error
                      ? `❌ ${error}`
                      : "Paste or type your JSON to visualize its structure here"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-slate-500 dark:text-slate-400">
        Built by Nirmal V G using Next.js & Tailwind CSS
      </footer>
    </div>
  )
}

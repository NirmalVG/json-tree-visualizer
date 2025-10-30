"use client"

import { useState } from "react"

const SAMPLE_JSON = {
  user: {
    id: 1,
    name: "John Doe",
    address: {
      city: "New York",
      country: "USA",
    },
  },
  items: [
    { id: 0, name: "item1" },
    { id: 1, name: "item2" },
  ],
}

interface JsonInputProps {
  onVisualize: (input: string) => void
  onReset: () => void
  error: string
}

export default function JsonInput({
  onVisualize,
  onReset,
  error,
}: JsonInputProps) {
  const [input, setInput] = useState("")

  const handleVisualize = () => {
    if (input.trim()) {
      onVisualize(input)
    }
  }

  const handleLoadSample = () => {
    const sampleJson = JSON.stringify(SAMPLE_JSON, null, 2)
    setInput(sampleJson)
  }

  const handleReset = () => {
    setInput("")
    onReset()
  }

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800">
        <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
          Paste or type JSON data
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your JSON here..."
          className="w-full h-64 p-3 border border-slate-300 dark:border-slate-700 rounded-lg font-mono text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />

        {error && (
          <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-700 dark:text-red-400 font-mono">
              {error}
            </p>
          </div>
        )}

        <button
          onClick={handleVisualize}
          disabled={!input.trim()}
          className="w-full mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
        >
          Generate Tree
        </button>
      </div>
    </div>
  )
}

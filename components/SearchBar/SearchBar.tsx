"use client"

import type React from "react"

import { useState } from "react"

interface SearchBarProps {
  onSearch: (path: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [searchInput, setSearchInput] = useState("")

  const handleSearch = () => {
    if (searchInput.trim()) {
      onSearch(searchInput)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="flex gap-2 items-center">
      <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="$.user.address.city"
        className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg font-mono text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={handleSearch}
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
      >
        Search
      </button>
    </div>
  )
}

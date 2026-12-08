"use client"

import { useState } from "react"

export default function FilterBar({ onFilterChange, onSearch }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const handleSearch = (value) => {
    setSearchTerm(value)
    onSearch?.(value)
  }

  const handleFilter = (status) => {
    setFilterStatus(status)
    onFilterChange?.(status)
  }

  return (
    <div className="bg-card rounded-xl border border-border p-4 mb-6 space-y-4">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search polls by question or keyword..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-10 py-2.5 pl-10 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleFilter("all")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filterStatus === "all"
              ? "bg-primary text-primary-foreground"
              : "border border-border text-foreground hover:bg-muted"
          }`}
        >
          All Polls
        </button>
        <button
          onClick={() => handleFilter("active")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filterStatus === "active"
              ? "bg-accent text-accent-foreground"
              : "border border-border text-foreground hover:bg-muted"
          }`}
        >
          Active
        </button>
        <button
          onClick={() => handleFilter("closed")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filterStatus === "closed"
              ? "bg-secondary text-secondary-foreground"
              : "border border-border text-foreground hover:bg-muted"
          }`}
        >
          Closed
        </button>
      </div>
    </div>
  )
}

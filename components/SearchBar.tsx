"use client"

import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface SearchBarProps {
  searchTerm: string
  onSearchChange: (term: string) => void
}

export function SearchBar({ searchTerm, onSearchChange }: SearchBarProps) {
  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 dark:text-gray-400" />{" "}
      {/* Increased icon size */}
      <Input
        type="text"
        placeholder="Search by title or domain..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="pl-10 pr-4 py-2.5 rounded-md border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-base h-12" /* Increased padding, height, and font size */
      />
    </div>
  )
}

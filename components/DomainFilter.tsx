"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Folder } from "lucide-react"

interface DomainFilterProps {
  domains: string[]
  selectedDomain: string
  onDomainChange: (domain: string) => void
}

export function DomainFilter({ domains, selectedDomain, onDomainChange }: DomainFilterProps) {
  return (
    <div className="relative w-full max-w-[220px]">
      {" "}
      {/* Slightly increased max-width */}
      <Select value={selectedDomain} onValueChange={onDomainChange}>
        <SelectTrigger className="w-full pl-10 h-12 text-base">
          {" "}
          {/* Increased padding, height, and font size */}
          <Folder className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 dark:text-gray-400" />{" "}
          {/* Increased icon size */}
          <SelectValue placeholder="Filter by Domain" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all" className="text-base">
            All Domains
          </SelectItem>{" "}
          {/* Increased font size */}
          {domains.map((domain) => (
            <SelectItem key={domain} value={domain} className="text-base">
              {" "}
              {/* Increased font size */}
              {domain}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

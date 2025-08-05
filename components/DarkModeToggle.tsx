"use client"

import { useState, useEffect } from "react" // Import useEffect and useState
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"

export function DarkModeToggle() {
  const [mounted, setMounted] = useState(false) // Add mounted state
  const { theme, setTheme } = useTheme()

  // useEffect runs only on the client after hydration
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Render a placeholder or null on the server and during initial hydration
    // This prevents a mismatch between server and client HTML
    return (
      <Button
        variant="outline"
        size="lg"
        aria-label="Toggle dark mode"
        className="opacity-0 pointer-events-none bg-transparent"
      />
    )
  }

  return (
    <Button
      variant="outline"
      size="lg" // Made button larger
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle dark mode"
    >
      {theme === "dark" ? (
        <Sun className="h-6 w-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" /> // Increased icon size
      ) : (
        <Moon className="h-6 w-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" /> // Increased icon size
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

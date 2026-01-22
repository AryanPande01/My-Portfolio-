"use client"

import { useEffect, useState, useRef } from "react"
import { usePathname } from "next/navigation"

export function PageTransition() {
  const pathname = usePathname()
  const [isVisible, setIsVisible] = useState(false)
  const [pageName, setPageName] = useState("")
  const [animationState, setAnimationState] = useState<"entering" | "exiting" | "hidden">("hidden")
  const prevPathnameRef = useRef<string | null>(null)
  const timeoutRefs = useRef<NodeJS.Timeout[]>([])

  useEffect(() => {
    // Clear any existing timeouts
    timeoutRefs.current.forEach(clearTimeout)
    timeoutRefs.current = []

    // Skip on initial mount - just set the ref
    if (prevPathnameRef.current === null) {
      prevPathnameRef.current = pathname
      return
    }

    // Only show transition if pathname actually changed
    if (pathname !== prevPathnameRef.current) {
      // Get page name from pathname
      let name = "Home"
      if (pathname !== "/") {
        const pathParts = pathname.slice(1).split("/")
        name = pathParts[0].charAt(0).toUpperCase() + pathParts[0].slice(1)
      }

      // Show transition
      setIsVisible(true)
      setPageName(name)
      setAnimationState("entering")
      prevPathnameRef.current = pathname

      // Start exit animation after brief display
      const exitTimer = setTimeout(() => {
        setAnimationState("exiting")
      }, 400)
      timeoutRefs.current.push(exitTimer)

      // Hide completely after animation
      const hideTimer = setTimeout(() => {
        setIsVisible(false)
        setAnimationState("hidden")
      }, 900)
      timeoutRefs.current.push(hideTimer)
    }
  }, [pathname])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach(clearTimeout)
    }
  }, [])

  if (!isVisible || animationState === "hidden") return null

  // Correct opacity values: 1 when entering, 0 when exiting
  const overlayOpacity = animationState === "entering" ? 1 : 0
  const overlayScale = animationState === "entering" ? 1 : 1.05
  const textOpacity = animationState === "entering" ? 1 : 0
  const textTransform = animationState === "entering" 
    ? "translateY(0) scale(1)" 
    : "translateY(-20px) scale(0.95)"

  return (
    <div 
      className="fixed inset-0"
      style={{
        zIndex: 10001,
        pointerEvents: "none",
        willChange: "opacity, transform",
      }}
    >
      {/* Splash overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, oklch(0.18 0.08 260) 0%, oklch(0.14 0.06 250) 35%, oklch(0.08 0.04 240) 100%)",
          opacity: overlayOpacity,
          transform: `scale(${overlayScale})`,
          transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
        }}
      />

      {/* Page name text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h1
          className="text-7xl md:text-9xl font-bold text-white/90 tracking-tight"
          style={{
            opacity: textOpacity,
            transform: textTransform,
            textShadow: "0 0 60px rgba(255, 255, 255, 0.3)",
            transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
          }}
        >
          {pageName}
        </h1>
      </div>
    </div>
  )
}

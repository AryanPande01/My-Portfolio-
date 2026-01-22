"use client"

import { useEffect, useState } from "react"

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if device has a mouse (not touch-only)
    const hasMouse = window.matchMedia("(pointer: fine)").matches
    if (!hasMouse) return

    setIsVisible(true)

    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    // Handle hover states on interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".nav-pill") ||
        target.closest(".contact-badge") ||
        target.closest(".cta-button") ||
        target.closest(".card-hover") ||
        target.closest("[role='button']")
      ) {
        setIsHovering(true)
      }
    }

    const handleMouseOut = () => {
      setIsHovering(false)
    }

    window.addEventListener("mousemove", updateCursor)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseover", handleMouseOver, true)
    document.addEventListener("mouseout", handleMouseOut, true)

    return () => {
      window.removeEventListener("mousemove", updateCursor)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseover", handleMouseOver, true)
      document.removeEventListener("mouseout", handleMouseOut, true)
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Main cursor dot */}
      <div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
          transition: "transform 0.08s linear",
        }}
      >
        <div
          className={`w-4 h-4 rounded-full bg-white transition-all duration-200 ${
            isHovering ? "scale-150" : isClicking ? "scale-75" : "scale-100"
          }`}
          style={{
            boxShadow: isHovering 
              ? "0 0 15px rgba(255, 255, 255, 0.8), 0 0 30px rgba(255, 255, 255, 0.4)"
              : "0 0 8px rgba(255, 255, 255, 0.6)",
          }}
        />
      </div>

      {/* Outer ring */}
      <div
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
          transition: "all 0.15s cubic-bezier(0.2, 0, 0, 1)",
        }}
      >
        <div
          className={`rounded-full border-2 transition-all duration-200 ${
            isHovering
              ? "w-14 h-14 border-white/70"
              : isClicking
                ? "w-7 h-7 border-white/60"
                : "w-10 h-10 border-white/50"
          }`}
          style={{
            boxShadow: isHovering
              ? "0 0 20px rgba(255, 255, 255, 0.5), 0 0 40px rgba(255, 255, 255, 0.2)"
              : "0 0 10px rgba(255, 255, 255, 0.3)",
          }}
        />
      </div>

      {/* Trailing dot */}
      <div
        className="fixed pointer-events-none z-[9997]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
          transition: "all 0.25s cubic-bezier(0.2, 0, 0, 1)",
        }}
      >
        <div 
          className="w-3 h-3 rounded-full bg-white/30"
          style={{
            boxShadow: "0 0 8px rgba(255, 255, 255, 0.2)",
          }}
        />
      </div>
    </>
  )
}

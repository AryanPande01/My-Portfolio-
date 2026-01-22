"use client"

import { useEffect, useState } from "react"

interface LoaderProps {
  size?: "sm" | "md" | "lg"
  text?: string
}

export function Loader({ size = "md", text }: LoaderProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`relative ${sizeClasses[size]}`}>
        {/* Outer ring */}
        <div
          className={`absolute inset-0 border-4 border-white/20 rounded-full ${sizeClasses[size]}`}
        />
        {/* Spinning ring */}
        <div
          className={`absolute inset-0 border-4 border-transparent border-t-white rounded-full animate-spin ${sizeClasses[size]}`}
          style={{ animationDuration: "1s" }}
        />
        {/* Inner dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        </div>
      </div>
      {text && (
        <p className="text-white/70 text-sm font-medium animate-pulse">{text}</p>
      )}
    </div>
  )
}

export function PageLoader() {
  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, oklch(0.18 0.08 260) 0%, oklch(0.14 0.06 250) 35%, oklch(0.08 0.04 240) 100%)",
      }}
    >
      <Loader size="lg" text="Loading..." />
    </div>
  )
}

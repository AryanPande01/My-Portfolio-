"use client"

import { useEffect, useState } from "react"

export function SplashScreen() {
  const [mounted, setMounted] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    // Only show on initial page load
    const hasSeenSplash = typeof window !== "undefined" && sessionStorage.getItem("hasSeenSplash")
    
    if (hasSeenSplash) {
      return
    }

    // Generate particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.5,
    }))
    setParticles(newParticles)

    setMounted(true)
    setShouldRender(true)
    
    // Start exit animation after 2.5 seconds
    const exitTimer = setTimeout(() => {
      setIsExiting(true)
    }, 2500)

    // Remove from DOM after animation completes
    const removeTimer = setTimeout(() => {
      setShouldRender(false)
      if (typeof window !== "undefined") {
        sessionStorage.setItem("hasSeenSplash", "true")
      }
    }, 3300)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(removeTimer)
    }
  }, [])

  // Don't render on server or if already seen
  if (!mounted || !shouldRender) return null

  return (
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden ${
        isExiting ? "opacity-0" : "opacity-100"
      }`}
      style={{
        background: "linear-gradient(135deg, oklch(0.18 0.08 260) 0%, oklch(0.14 0.06 250) 35%, oklch(0.08 0.04 240) 100%)",
        transition: "opacity 0.8s ease-out",
        pointerEvents: isExiting ? "none" : "auto",
        willChange: "opacity",
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white/20"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${4 + Math.random() * 4}px`,
              height: `${4 + Math.random() * 4}px`,
              animation: `floatParticle 8s ease-in-out infinite ${particle.delay}s`,
              opacity: isExiting ? 0 : 1,
              transition: "opacity 0.8s ease-out",
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* Animated circles - larger and more prominent */}
        <div className="absolute inset-0 flex items-center justify-center -z-10">
          <div
            className={`absolute w-96 h-96 border-2 border-white/10 rounded-full ${
              isExiting ? "scale-200 opacity-0" : "scale-100 opacity-100"
            }`}
            style={{
              transition: "all 1s ease-out",
              animation: "rotate 20s linear infinite",
            }}
          />
          <div
            className={`absolute w-80 h-80 border-2 border-white/15 rounded-full ${
              isExiting ? "scale-200 opacity-0" : "scale-100 opacity-100"
            }`}
            style={{
              transition: "all 1s ease-out 0.1s",
              animation: "rotate 15s linear infinite reverse",
            }}
          />
          <div
            className={`absolute w-64 h-64 border-2 border-white/20 rounded-full ${
              isExiting ? "scale-200 opacity-0" : "scale-100 opacity-100"
            }`}
            style={{
              transition: "all 1s ease-out 0.2s",
            }}
          />
        </div>

        {/* Main text with gradient */}
        <div
          className={`relative ${
            isExiting
              ? "opacity-0 scale-90 translate-y-8"
              : "opacity-100 scale-100 translate-y-0"
          }`}
          style={{
            transition: "all 0.8s ease-out",
          }}
        >
          {/* Glowing text effect */}
          <h1
            className="text-7xl md:text-9xl font-bold mb-6 tracking-tight relative"
            style={{
              background: "linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(200, 220, 255, 1) 50%, rgba(255, 255, 255, 1) 100%)",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "gradientShift 3s ease infinite",
              textShadow: "0 0 80px rgba(255, 255, 255, 0.5), 0 0 120px rgba(200, 220, 255, 0.3)",
              filter: "drop-shadow(0 0 30px rgba(255, 255, 255, 0.5))",
            }}
          >
            Portfolio
          </h1>

          {/* Subtitle with typewriter effect */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            <p
              className="text-xl md:text-2xl text-white/80 font-light tracking-wider"
              style={{
                animation: "fadeInUp 1s ease-out 0.5s both",
              }}
            >
              Aryan Pande
            </p>
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          </div>

          {/* Animated dots loader */}
          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="w-3 h-3 rounded-full bg-white/60"
                style={{
                  animation: `pulseDot 1.5s ease-in-out infinite ${index * 0.2}s`,
                  boxShadow: "0 0 20px rgba(255, 255, 255, 0.5)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Bottom decorative elements */}
        <div
          className={`absolute bottom-20 left-1/2 transform -translate-x-1/2 ${
            isExiting ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          }`}
          style={{
            transition: "all 0.8s ease-out 0.3s",
          }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-white/30" />
            <div className="w-2 h-2 rounded-full bg-white/40" />
            <div className="w-24 h-px bg-gradient-to-r from-white/30 via-white/50 to-white/30" />
            <div className="w-2 h-2 rounded-full bg-white/40" />
            <div className="w-12 h-px bg-gradient-to-r from-white/30 to-transparent" />
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes floatParticle {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translate(20px, -20px) scale(1.2);
            opacity: 0.6;
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulseDot {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.3);
          }
        }
      `}</style>
    </div>
  )
}

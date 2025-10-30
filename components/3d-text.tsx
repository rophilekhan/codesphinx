"use client"

import { useEffect, useRef } from "react"

interface Text3DProps {
  text: string
  className?: string
  delay?: number
}

export function Text3D({ text, className = "", delay = 0 }: Text3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const letters = container.querySelectorAll(".letter")
    letters.forEach((letter, index) => {
      const element = letter as HTMLElement
      element.style.animation = `float3d 3s ease-in-out infinite`
      element.style.animationDelay = `${delay + index * 0.1}s`
    })
  }, [delay])

  return (
    <div ref={containerRef} className={`inline-block ${className}`}>
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="letter inline-block"
          style={{
            perspective: "1000px",
            transformStyle: "preserve-3d",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  )
}

export function AnimatedHeading({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h2 className={`text-4xl sm:text-5xl font-bold ${className}`}>
      {text.split(" ").map((word, idx) => (
        <span key={idx} className="inline-block mr-2">
          {word.split("").map((char, charIdx) => (
            <span
              key={charIdx}
              className="inline-block animate-bounce"
              style={{
                animationDelay: `${idx * 0.1 + charIdx * 0.05}s`,
              }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </h2>
  )
}

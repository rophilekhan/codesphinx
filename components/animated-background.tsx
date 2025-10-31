"use client"

import { useEffect, useRef } from "react"

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    canvas.width = width
    canvas.height = height

    interface Particle {
      x: number
      y: number
      z: number
      vx: number
      vy: number
      vz: number
      size: number
      opacity: number
      shape: "circle" | "triangle" | "cube"
      rotation: number
      rotationSpeed: number
      color: string
    }

    const particles: Particle[] = []
    const particleCount = 150
    const shapes: Particle["shape"][] = ["circle", "triangle", "cube"]

    const colors = ["#FF8C42", "#FF5C7C", "#FFA500", "#FF9C00", "#FFC700"]

    for (let i = 0; i < particleCount; i++) {
      const shape = shapes[Math.floor(Math.random() * shapes.length)]
      const color = colors[Math.floor(Math.random() * colors.length)]
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 500,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        vz: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.6 + 0.3,
        shape,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        color,
      })
    }

    const drawParticle = (p: Particle) => {
      const scale = 1 - p.z / 600
      const size = p.size * scale

      ctx.save()
      // Interactive mouse parallax
      const dx = (p.x - mouse.current.x) * 0.002 * (p.z / 100)
      const dy = (p.y - mouse.current.y) * 0.002 * (p.z / 100)
      ctx.translate(p.x + dx, p.y + dy)
      ctx.rotate(p.rotation)

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 3)
      gradient.addColorStop(0, `${p.color}AA`)
      gradient.addColorStop(0.7, `${p.color}44`)
      gradient.addColorStop(1, "transparent")
      ctx.fillStyle = gradient
      ctx.strokeStyle = `${p.color}77`
      ctx.lineWidth = 1

      switch (p.shape) {
        case "circle":
          ctx.beginPath()
          ctx.arc(0, 0, size, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
          break
        case "triangle":
          ctx.beginPath()
          ctx.moveTo(0, -size)
          ctx.lineTo(size, size)
          ctx.lineTo(-size, size)
          ctx.closePath()
          ctx.fill()
          ctx.stroke()
          break
        case "cube":
          ctx.beginPath()
          ctx.rect(-size, -size, size * 2, size * 2)
          ctx.fill()
          ctx.stroke()
          break
      }

      ctx.restore()
    }

    const animate = () => {
      // Dark transparent background for trail effect
      ctx.fillStyle = "rgba(10,10,10,0.15)"
      ctx.fillRect(0, 0, width, height)

      // Draw background grid
      ctx.strokeStyle = "rgba(255, 140, 66, 0.05)"
      ctx.lineWidth = 1
      const gridSize = 100
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dz = (p1.z - p2.z) * 0.3
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
          if (dist < 120) {
            ctx.strokeStyle = `rgba(255,140,66,${0.2 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }

      // Draw all particles
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.z += p.vz
        p.rotation += p.rotationSpeed

        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0
        if (p.z < 0) p.z = 500
        if (p.z > 500) p.z = 0

        drawParticle(p)
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Track mouse
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />
}

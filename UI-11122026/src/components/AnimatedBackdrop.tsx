import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  radius: number
  speed: number
  phase: number
}

function AnimatedBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = window.innerWidth
    let height = window.innerHeight
    let frameId = 0
    let lastTime = 0
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    const particles: Particle[] = []
    const particleCount = Math.min(64, Math.max(28, Math.floor(width / 24)))

    for (let index = 0; index < particleCount; index += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.5,
        speed: Math.random() * 7 + 3,
        phase: Math.random() * Math.PI * 2,
      })
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * pixelRatio)
      canvas.height = Math.floor(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const draw = (time: number) => {
      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0
      lastTime = time
      context.clearRect(0, 0, width, height)

      for (const particle of particles) {
        if (!reducedMotion) {
          particle.y -= particle.speed * delta
          particle.x += Math.sin(time / 1800 + particle.phase) * delta * 5
          if (particle.y < -4) {
            particle.y = height + 4
            particle.x = Math.random() * width
          }
        }

        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fillStyle = 'rgba(177, 174, 255, 0.56)'
        context.fill()
      }

      for (let first = 0; first < particles.length; first += 1) {
        for (let second = first + 1; second < particles.length; second += 1) {
          const a = particles[first]
          const b = particles[second]
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance > 120) continue

          context.beginPath()
          context.moveTo(a.x, a.y)
          context.lineTo(b.x, b.y)
          context.strokeStyle = `rgba(132, 127, 235, ${(1 - distance / 120) * 0.12})`
          context.lineWidth = 0.7
          context.stroke()
        }
      }

      if (!reducedMotion) frameId = window.requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    if (reducedMotion) draw(0)
    else frameId = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />
}

export default AnimatedBackdrop

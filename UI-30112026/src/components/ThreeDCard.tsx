

import { useState, type PointerEvent } from 'react'



export default function ThreeDCard() {
     const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height

    setTilt({
      x: (0.5 - y) * 14,
      y: (x - 0.5) * 14,
    })
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0 })
  }
  return (
    <article
      aria-label="Interactive 3D creative studio card"
      className="three-d-card three-d-card--showcase"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
    >
      <div className="card-glow" aria-hidden="true" />
      <div className="card-grain" aria-hidden="true" />
      <div className="card-content card-content--showcase">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="card-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="text-font12 font-semibold tracking-[0.16em]">
              FORM / 01
            </span>
          </div>
          <span className="card-index text-font10 tracking-[0.18em]">
            EST. 2025
          </span>
        </header>
        <div className="card-art" aria-hidden="true">
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
          <div className="art-orbit art-orbit-three" />
          <div className="art-core">
            <div className="art-core-shine" />
          </div>
          <span className="art-spark art-spark-one" />
          <span className="art-spark art-spark-two" />
          <span className="art-spark art-spark-three" />
        </div>
        <footer className="flex items-end justify-between">
          <div>
            <p className="mb-1 text-font10 font-medium uppercase tracking-[0.2em] text-teal-100/70">
              Creative studio
            </p>
            <h2 className="text-font24 font-medium leading-tight tracking-[-0.04em]">
              Ideas in another
              <br />
              dimension.
            </h2>
          </div>
          <span className="card-arrow card-arrow--small" aria-hidden="true">
            ↗
          </span>
        </footer>
      </div>
    </article>
  )
}

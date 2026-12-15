

import { useEffect, useState } from "react"

function App() {
  const [viewport, setViewport] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener("resize", updateViewport)
    return () => window.removeEventListener("resize", updateViewport)
  }, [])

  return (
    <main>
      <section className="hero">
        <div className="hero__content">
          <h1>Thoughtful design, built to scale.</h1>
          <h2 className="text-primary 2xl:text-secondary">
            A warm, flexible visual foundation.
          </h2>
          <h3>Color and typography in harmony.</h3>
          <p>
            A responsive starting point shaped by a considered palette and a
            flexible type scale.
          </p>
          <output className="viewport-size" aria-label="Viewport dimensions">
            Width: {viewport.width}px x Height: {viewport.height}px
          </output>
        </div>
      </section>
    </main>
  )
}

export default App

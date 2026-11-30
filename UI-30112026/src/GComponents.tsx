import { useState, type PointerEvent } from 'react'
import DemoCard from './components/DemoCard'
import HComponents from './HComponents'

function CheckboxValuesDemo() {
  const [values, setValues] = useState<string[]>([])
  const options = ['Design', 'Engineering', 'Research']

  function toggle(value: string, checked: boolean) {
    setValues((current) => checked
      ? [...current, value]
      : current.filter((item) => item !== value))
  }

  return (
    <div className="checkbox-values-demo">
      <fieldset>
        <legend>Choose your interests</legend>
        {options.map((option) => (
          <label key={option}>
            <input name="interests" onChange={(event) => toggle(option, event.target.checked)} type="checkbox" value={option} />
            {option}
          </label>
        ))}
      </fieldset>
      <p>Selected: <strong>{values.length ? values.join(', ') : 'None yet'}</strong></p>
    </div>
  )
}

function GithubGlobeDemo() {
  return (
    <div className="github-globe-demo">
      <svg aria-label="Animated globe with connected project locations" role="img" viewBox="0 0 220 220">
        <defs>
          <radialGradient id="globe-fill" cx="35%" cy="28%">
            <stop offset="0%" stopColor="#40695a" />
            <stop offset="100%" stopColor="#111d20" />
          </radialGradient>
          <clipPath id="globe-clip"><circle cx="110" cy="110" r="79" /></clipPath>
        </defs>
        <circle className="globe-halo" cx="110" cy="110" r="98" />
        <circle cx="110" cy="110" fill="url(#globe-fill)" r="79" stroke="#78b691" strokeOpacity=".65" />
        <g clipPath="url(#globe-clip)" fill="none" stroke="#8ad2a7" strokeOpacity=".45">
          <ellipse cx="110" cy="110" rx="33" ry="79" />
          <ellipse cx="110" cy="110" rx="64" ry="79" />
          <ellipse cx="110" cy="110" rx="79" ry="30" />
          <ellipse cx="110" cy="110" rx="79" ry="56" />
          <path d="M25 92h170M28 130h164" />
        </g>
        <g className="globe-routes" fill="none" stroke="#baf4c8" strokeWidth="1.5">
          <path d="m66 87 50-25 43 54-66 37-27-66z" />
          <path d="m66 87 93 29M116 62l-23 91" />
        </g>
        <g fill="#e1ffe8">
          <circle cx="66" cy="87" r="4" /><circle cx="116" cy="62" r="4" />
          <circle cx="159" cy="116" r="4" /><circle cx="93" cy="153" r="4" />
        </g>
      </svg>
      <span>COMMUNITY, CONNECTED</span>
    </div>
  )
}

function GlareCardDemo() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    setPoint({ x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 })
  }
  return (
    <div className="glare-card-demo" onPointerMove={move} style={{ backgroundImage: `radial-gradient(circle at ${point.x}% ${point.y}%, rgb(255 255 255 / 27%), transparent 32%), linear-gradient(140deg, #274740, #10211f)` }}>
      <span>MEMBER / 014</span><strong>Move the light<br />across the card.</strong><i aria-hidden="true">✦</i>
    </div>
  )
}

function GlassmorphismDemo() {
  return (
    <div className="glassmorphism-demo">
      <span className="glass-orb glass-orb--one" /><span className="glass-orb glass-orb--two" />
      <article><small>YOUR SPACE</small><strong>Everything<br />in its place.</strong><button type="button">Open workspace ↗</button></article>
    </div>
  )
}

function GlowingEffectDemo() {
  return <button className="glowing-effect-demo" type="button"><span>✦</span> Glow on hover</button>
}

function GlowingStarsDemo() {
  const stars = [
    { x: 12, y: 22 }, { x: 27, y: 70 }, { x: 43, y: 36 }, { x: 61, y: 17 },
    { x: 79, y: 58 }, { x: 90, y: 30 }, { x: 72, y: 82 }, { x: 34, y: 14 },
    { x: 51, y: 67 }, { x: 18, y: 48 }, { x: 86, y: 78 }, { x: 57, y: 45 },
  ]
  return (
    <div className="glowing-stars-demo">
      {stars.map((star, index) => <span key={index} style={{ left: `${star.x}%`, top: `${star.y}%`, animationDelay: `${index * 130}ms` }} />)}
      <strong>A sky full<br />of possibility.</strong>
    </div>
  )
}

function GlowingTextDemo() {
  return <div className="glowing-text-demo"><span>MAKE SOMETHING</span><strong>remarkable</strong><small>Let the idea shine.</small></div>
}

function GoogleChartsDemo() {
  return (
    <div className="google-chart-demo">
      <header><span>Weekly activity</span><strong>+18.4%</strong></header>
      <svg aria-label="Weekly activity line chart" role="img" viewBox="0 0 320 150">
        <defs><linearGradient id="chart-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#76b799" stopOpacity=".35" /><stop offset="100%" stopColor="#76b799" stopOpacity="0" /></linearGradient></defs>
        <path d="M18 120H310M18 84H310M18 48H310M18 12H310" stroke="#e6eee9" />
        <path d="M18 112 61 95 104 102 147 61 190 72 233 35 276 48 310 20v100H18z" fill="url(#chart-area)" />
        <path d="m18 112 43-17 43 7 43-41 43 11 43-37 43 13 34-28" fill="none" stroke="#4d9475" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        <g fill="#fff" stroke="#4d9475" strokeWidth="2"><circle cx="61" cy="95" r="4" /><circle cx="147" cy="61" r="4" /><circle cx="233" cy="35" r="4" /><circle cx="310" cy="20" r="4" /></g>
      </svg>
      <footer><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></footer>
    </div>
  )
}

function GoogleFontsDemo() {
  const [style, setStyle] = useState('Editorial')
  return (
    <div className="google-fonts-demo">
      <div><button className={style === 'Editorial' ? 'is-selected' : ''} onClick={() => setStyle('Editorial')} type="button">Editorial</button><button className={style === 'Geometric' ? 'is-selected' : ''} onClick={() => setStyle('Geometric')} type="button">Geometric</button></div>
      <strong className={style === 'Editorial' ? 'is-editorial' : 'is-geometric'}>Good type<br />sets the tone.</strong>
      <small>Font pairing preview · local fallback fonts</small>
    </div>
  )
}

function GoogleGeminiEffectDemo() {
  const [prompt, setPrompt] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <div className="gemini-effect-demo">
      <div className="gemini-heading"><span aria-hidden="true">✧</span><div><strong>Good afternoon</strong><small>What would you like to explore?</small></div></div>
      {sent && <p className="gemini-response">Here’s a little inspiration: start with one clear idea, then build something useful around it.</p>}
      <form onSubmit={(event) => { event.preventDefault(); if (prompt.trim()) setSent(true) }}>
        <input aria-label="Ask the assistant" onChange={(event) => { setPrompt(event.target.value); setSent(false) }} placeholder="Ask anything..." value={prompt} />
        <button aria-label="Send prompt" type="submit">↑</button>
      </form>
      <small>Local UI preview · no assistant API connection</small>
    </div>
  )
}

function GoogleMapsDemo() {
  const [zoom, setZoom] = useState(1)
  return (
    <div className="google-maps-demo">
      <div className="map-art" style={{ transform: `scale(${zoom})` }}>
        <svg aria-hidden="true" viewBox="0 0 360 220">
          <path className="map-water" d="M0 0h360v220H0z" />
          <path className="map-land" d="M-20 48 76 17l48 32 68-22 52 47 86-19 42 23v160H-20z" />
          <path className="map-road" d="m-5 179 82-52 62 20 57-69 76 13 92-58M58-10l20 66 64 34-18 83 63 58" />
          <path className="map-road map-road--minor" d="m4 102 71 8 62-42 64 14 54-52M124 230l21-67 81-9 58-43 81 7" />
        </svg>
        <span className="map-pin" aria-label="Map location">●</span>
        <span className="map-label">Studio North</span>
      </div>
      <div className="map-controls"><small>Map preview · no external map service</small><div><button aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(1, value - .1))} type="button">−</button><button aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(1.3, value + .1))} type="button">+</button></div></div>
    </div>
  )
}

function GoogleSearchDemo() {
  const [query, setQuery] = useState('')
  const suggestions = ['Design systems', 'Grid layout', 'Glowing text']
  const results = suggestions.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="google-search-demo">
      <div className="search-wordmark"><span>G</span><i>o</i><b>o</b><em>g</em><span>l</span><i>e</i></div>
      <label><span aria-hidden="true">⌕</span><input aria-label="Search local examples" onChange={(event) => setQuery(event.target.value)} placeholder="Search examples" value={query} /><button aria-label="Clear search" onClick={() => setQuery('')} type="button">×</button></label>
      {query && <ul>{results.length ? results.map((item) => <li key={item}>{item}</li>) : <li>No local matches</li>}</ul>}
      <small>Search preview · results stay in this demo</small>
    </div>
  )
}

function GoogleTranslateDemo() {
  const [language, setLanguage] = useState('French')
  const translations: Record<string, string> = {
    French: 'Bonjour, le monde.',
    Spanish: 'Hola, mundo.',
    Japanese: 'こんにちは、世界。',
  }
  return (
    <div className="google-translate-demo">
      <div><span>English</span><strong>Hello, world.</strong></div>
      <span className="translate-arrow" aria-hidden="true">→</span>
      <label><select aria-label="Translate to language" onChange={(event) => setLanguage(event.target.value)} value={language}><option>French</option><option>Spanish</option><option>Japanese</option></select><strong lang={language === 'Japanese' ? 'ja' : language === 'French' ? 'fr' : 'es'}>{translations[language]}</strong></label>
      <small>Sample translations · no translation service connection</small>
    </div>
  )
}

function GradientAnimationDemo() {
  return <div className="gradient-animation-demo"><span>COLOR IN MOTION</span><strong>Keep exploring.</strong></div>
}

function GradientBgScrollDemo() {
  const [step, setStep] = useState(0)
  const gradients = [
    'linear-gradient(135deg, #e1f1e7, #a4cbb0)',
    'linear-gradient(135deg, #e4edf4, #a8c7d2)',
    'linear-gradient(135deg, #f3eadc, #d6b98f)',
  ]
  return (
    <div className="gradient-scroll-demo" onScroll={(event) => setStep(Math.min(2, Math.floor(event.currentTarget.scrollTop / 80)))} style={{ background: gradients[step] }}>
      <strong>Scroll into<br />a new color.</strong>
      {[1, 2, 3].map((item) => <span key={item}>SCENE 0{item}</span>)}
    </div>
  )
}

function GridDotsBackgroundDemo() {
  const [pattern, setPattern] = useState('Grid')
  return (
    <div className={`grid-dots-demo ${pattern === 'Dots' ? 'is-dots' : ''}`}>
      <strong>{pattern} background</strong>
      <div>{['Grid', 'Dots'].map((item) => <button className={pattern === item ? 'is-selected' : ''} key={item} onClick={() => setPattern(item)} type="button">{item}</button>)}</div>
    </div>
  )
}

function GridLayoutDemo() {
  const [columns, setColumns] = useState(3)
  return (
    <div className="grid-layout-demo">
      <div className="grid-layout-tiles" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>{Array.from({ length: 8 }, (_, index) => <span key={index}>{index + 1}</span>)}</div>
      <label>Columns <input aria-label="Grid columns" max="4" min="2" onChange={(event) => setColumns(Number(event.target.value))} type="range" value={columns} /><output>{columns}</output></label>
    </div>
  )
}

function GridTileDemo() {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <div className="grid-tile-demo">
      {['Sketch', 'Palette', 'Layout', 'Type'].map((item, index) => (
        <button
          aria-pressed={selected === index}
          className={selected === index ? 'is-selected' : ''}
          key={item}
          onClick={() => setSelected(selected === index ? null : index)}
          type="button"
        >
          <span>0{index + 1}</span>
          <strong>{item}</strong>
        </button>
      ))}
    </div>
  )
}

function GridTileCodebaseDemo() {
  return (
    <div className="grid-tile-codebase">
      <header>
        <span>layout.tsx</span>
        <i>•••</i>
      </header>
      <pre>
        <code>
          <span>const</span> tiles = [
          {'{'} id: <em>&quot;ideas&quot;</em>, span: <b>2</b> {'}'},
          {'{'} id: <em>&quot;notes&quot;</em>, span: <b>1</b> {'}'},
          ]
          {'\n\n'}
          <strong>return</strong> &lt;BentoGrid tiles={'{'}tiles{'}'} /&gt;
        </code>
      </pre>
      <footer>
        <span>GRID / TILE</span>
        <span>RESPONSIVE</span>
      </footer>
    </div>
  )
}

function GComponents() {
  return (
    <>
      <DemoCard title="Get checkbox values using checkbox name" description="Select multiple options and read the values by name."><CheckboxValuesDemo /></DemoCard>
      <DemoCard title="Github Globe" description="A locally-rendered globe with connected project locations."><GithubGlobeDemo /></DemoCard>
      <DemoCard title="Glare Card" description="A pointer-controlled light glare across a card."><GlareCardDemo /></DemoCard>
      <DemoCard title="Glassmorphism" description="Translucent glass layered over soft color."><GlassmorphismDemo /></DemoCard>
      <DemoCard title="Glowing effect" description="A softly glowing button on hover."><GlowingEffectDemo /></DemoCard>
      <DemoCard title="Glowing Stars" description="Twinkling stars over a night sky."><GlowingStarsDemo /></DemoCard>
      <DemoCard title="Glowing text" description="A luminous text treatment."><GlowingTextDemo /></DemoCard>
      <DemoCard title="Google charts" description="A small SVG chart preview, rendered locally."><GoogleChartsDemo /></DemoCard>
      <DemoCard title="Google fonts" description="Compare local type styles without loading a remote font."><GoogleFontsDemo /></DemoCard>
      <DemoCard title="Google Gemini Effect" description="An assistant-style composer with a local sample response."><GoogleGeminiEffectDemo /></DemoCard>
      <DemoCard title="Google maps" description="A locally-drawn map preview with zoom controls."><GoogleMapsDemo /></DemoCard>
      <DemoCard title="Google search engine" description="Search local demo suggestions in a familiar layout."><GoogleSearchDemo /></DemoCard>
      <DemoCard title="Google Translate" description="Switch between a few local sample translations."><GoogleTranslateDemo /></DemoCard>
      <DemoCard title="Gradient Animation" description="An animated gradient background."><GradientAnimationDemo /></DemoCard>
      <DemoCard title="Gradient bg scroll" description="Scroll to shift between gradient scenes."><GradientBgScrollDemo /></DemoCard>
      <DemoCard title="Grid and Dot Backgrounds" description="Toggle between grid and dot patterns."><GridDotsBackgroundDemo /></DemoCard>
      <DemoCard title="Grid layout" description="Adjust the number of columns in a responsive grid."><GridLayoutDemo /></DemoCard>
      <DemoCard title="Grid tile" description="Select a tile in a simple content grid."><GridTileDemo /></DemoCard>
      <DemoCard title="Grid tile Codebase" description="A code-themed tile showing a responsive grid snippet."><GridTileCodebaseDemo /></DemoCard>
      <HComponents />
    </>
  )
}

export default GComponents
  
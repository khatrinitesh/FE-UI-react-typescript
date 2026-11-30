import { useState, type CSSProperties, type PointerEvent } from 'react'
import DemoCard from './components/DemoCard'
import LComponents from './LComponents'

function IconBarDemo() {
  const [active, setActive] = useState('Home')
  const items = [
    { icon: '⌂', label: 'Home' },
    { icon: '▦', label: 'Projects' },
    { icon: '✉', label: 'Inbox' },
    { icon: '⚙', label: 'Settings' },
  ]

  return (
    <nav aria-label="Icon bar" className="icon-bar-demo">
      {items.map((item) => (
        <button aria-current={active === item.label ? 'page' : undefined} className={active === item.label ? 'is-active' : ''} key={item.label} onClick={() => setActive(item.label)} type="button">
          <span aria-hidden="true">{item.icon}</span><small>{item.label}</small>
        </button>
      ))}
    </nav>
  )
}

function IconButtonsDemo() {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [shared, setShared] = useState(false)

  return (
    <div className="icon-buttons-demo">
      <button aria-label={liked ? 'Unlike' : 'Like'} aria-pressed={liked} className={liked ? 'is-active' : ''} onClick={() => setLiked((value) => !value)} type="button">♡</button>
      <button aria-label={saved ? 'Remove bookmark' : 'Bookmark'} aria-pressed={saved} className={saved ? 'is-active' : ''} onClick={() => setSaved((value) => !value)} type="button">⌑</button>
      <button aria-label="Share" aria-pressed={shared} className={shared ? 'is-active' : ''} onClick={() => setShared((value) => !value)} type="button">↗</button>
    </div>
  )
}

const autoplayFrame = `<!doctype html>
<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
      * { box-sizing: border-box; }
      body { display: grid; height: 100vh; margin: 0; place-items: center; overflow: hidden; background: linear-gradient(135deg, #dcebe1, #f3e4cc); }
      .sun { width: 70px; height: 70px; border-radius: 50%; background: #e9b873; animation: float 3s ease-in-out infinite alternate; }
      @keyframes float { to { transform: translateY(-18px) scale(1.08); } }
      @media (prefers-reduced-motion: reduce) { .sun { animation: none; } }
    </style>
  </head>
  <body><div class="sun" aria-label="Autoplay animation"></div></body>
</html>`

function IframeAutoplayDemo() {
  return (
    <div className="iframe-autoplay-demo">
      <iframe allow="autoplay" sandbox="" srcDoc={autoplayFrame} title="Self-contained autoplay animation" />
      <small>Local iframe animation · no external media</small>
    </div>
  )
}

function ImageArt({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" className={className} preserveAspectRatio="xMidYMid slice" style={style} viewBox="0 0 360 210">
      <rect fill="#dce8dc" height="210" width="360" />
      <circle cx="266" cy="58" fill="#e9b873" r="29" />
      <path d="M0 148c61-42 119-43 169-10s114 32 191-12v84H0z" fill="#91b49a" />
      <path d="M0 174c73-46 127-14 186 5s111 8 174-31v62H0z" fill="#527b63" />
      <path d="M0 196c73-24 131-9 186 3s112 4 174-15v26H0z" fill="#355b49" />
    </svg>
  )
}

function ImageBurstDemo() {
  const [burst, setBurst] = useState(false)
  return (
    <div className={`image-burst-demo ${burst ? 'is-burst' : ''}`}>
      <div className="image-burst-art"><ImageArt /></div>
      {Array.from({ length: 8 }, (_, index) => <span className={`image-burst-piece image-burst-piece--${index + 1}`} key={index}><ImageArt /></span>)}
      <button className="demo-button" onClick={() => setBurst((value) => !value)} type="button">{burst ? 'Gather image' : 'Burst image'}</button>
    </div>
  )
}

function ImageComparisonDemo() {
  const [position, setPosition] = useState(52)
  return (
    <div className="image-comparison-demo">
      <div className="image-comparison-base"><ImageArt /><span>BEFORE</span></div>
      <div className="image-comparison-overlay" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}><ImageArt /><span>AFTER</span></div>
      <div aria-hidden="true" className="image-comparison-divider" style={{ left: `${position}%` }} />
      <input aria-label="Compare before and after image" max="100" min="0" onChange={(event) => setPosition(Number(event.target.value))} type="range" value={position} />
    </div>
  )
}

function ImageEffectsDemo() {
  const [effect, setEffect] = useState('Original')
  const effects = ['Original', 'B&W', 'Warm', 'Cool']
  return (
    <div className="image-effects-demo">
      <div className={`image-effects-art effect-${effect.toLowerCase().replace('&', 'w')}`}><ImageArt /></div>
      <div>{effects.map((item) => <button aria-pressed={effect === item} className={effect === item ? 'is-active' : ''} key={item} onClick={() => setEffect(item)} type="button">{item}</button>)}</div>
    </div>
  )
}

function ImageGridDemo() {
  const tiles = ['Form', 'Light', 'Still', 'Shape', 'Color', 'Space']
  return (
    <div className="image-grid-demo">
      {tiles.map((tile, index) => <div className={`image-grid-tile image-grid-tile--${index + 1}`} key={tile}><ImageArt /><span>0{index + 1} / {tile}</span></div>)}
    </div>
  )
}

function ImageMagnifierDemo() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  const [visible, setVisible] = useState(false)

  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    setPoint({
      x: ((event.clientX - bounds.left) / bounds.width) * 100,
      y: ((event.clientY - bounds.top) / bounds.height) * 100,
    })
  }

  return (
    <div className="image-magnifier-demo" onPointerEnter={() => setVisible(true)} onPointerLeave={() => setVisible(false)} onPointerMove={move}>
      <ImageArt />
      {visible && <span className="image-magnifier-lens" style={{ left: `${point.x}%`, top: `${point.y}%` }}><ImageArt style={{ left: `${50 - point.x * 2.4}%`, top: `${50 - point.y * 2.4}%` }} /></span>}
      <small>Move your pointer over the image.</small>
    </div>
  )
}

type ImageOverlayVariant = 'base' | 'fade' | 'icon' | 'slide' | 'text' | 'title' | 'zoom'

function ImageOverlayDemo({ variant }: { variant: ImageOverlayVariant }) {
  const copy = {
    base: ['FEATURED PROJECT', 'A little more light'],
    fade: ['', 'A softer point of view'],
    icon: ['', '↗'],
    slide: ['', 'Explore the collection'],
    text: ['', 'Thoughtfully made for everyday life.'],
    title: ['FIELD NOTES / 01', 'The quiet outdoors'],
    zoom: ['', 'Look a little closer'],
  }[variant]

  return (
    <div className={`image-overlay-demo image-overlay--${variant}`} tabIndex={0}>
      <ImageArt />
      <div><small>{copy[0]}</small><strong>{copy[1]}</strong></div>
    </div>
  )
}

function ImageTextDemo() {
  return (
    <div className="image-text-demo">
      <div><ImageArt /><span>FORM / FUNCTION / FEELING</span></div>
      <strong>Objects for the<br /><em>everyday ritual.</em></strong>
    </div>
  )
}

function ImageTextBlocksDemo() {
  return (
    <div className="image-text-blocks-demo">
      <ImageArt />
      <div><span>01 — MADE WITH INTENTION</span><strong>Good things take shape slowly.</strong><p>Considered materials and simple forms leave room for daily life.</p></div>
    </div>
  )
}

function ImageZoomDemo() {
  return (
    <div className="image-zoom-demo" tabIndex={0}>
      <ImageArt />
      <span>Hover to zoom</span>
    </div>
  )
}

function InfiniteMovingCardsDemo() {
  const cards = ['Thoughtful form', 'Natural materials', 'Made to last', 'Quiet details']
  return (
    <div className="infinite-moving-cards-demo">
      <div className="infinite-moving-cards-track">
        {[...cards, ...cards].map((card, index) => <article aria-hidden={index >= cards.length || undefined} key={`${card}-${index}`}><span>0{(index % cards.length) + 1}</span><strong>{card}</strong><i aria-hidden="true">↗</i></article>)}
      </div>
    </div>
  )
}

function InlineFormDemo() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <form className="inline-form-demo" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
      <label className="sr-only" htmlFor="inline-email">Email address</label>
      <input id="inline-email" onChange={() => setSubmitted(false)} placeholder="Your email address" required type="email" />
      <button type="submit">{submitted ? 'You’re on the list ✓' : 'Join the list →'}</button>
    </form>
  )
}

function InputFieldInNavbarDemo() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  return (
    <nav aria-label="Search navigation preview" className="input-navbar-demo">
      <strong>FIELDNOTES</strong>
      <button aria-expanded={open} aria-label={open ? 'Close search' : 'Open search'} onClick={() => setOpen((value) => !value)} type="button">⌕</button>
      {open && <input aria-label="Search the site" autoFocus onChange={(event) => setQuery(event.target.value)} placeholder="Search..." value={query} />}
    </nav>
  )
}

function InputFocusAutowidthDemo() {
  return (
    <label className="input-focus-autowidth-demo">
      <span aria-hidden="true">⌕</span>
      <input aria-label="Search with expanding input" placeholder="Focus to expand" />
    </label>
  )
}

function IComponents() {
  return (
    <>
      <DemoCard title="Icon bar" description="A compact icon navigation bar with an active item."><IconBarDemo /></DemoCard>
      <DemoCard title="Icon buttons" description="Toggle favorite and bookmark states with icon-only buttons."><IconButtonsDemo /></DemoCard>
      <DemoCard title="Iframe embed autoplay" description="A self-contained iframe showing a muted, CSS-driven autoplay animation."><IframeAutoplayDemo /></DemoCard>
      <DemoCard title="Image burst" description="Break an illustration into pieces and bring it back together."><ImageBurstDemo /></DemoCard>
      <DemoCard title="Image comparison slider" description="Drag the slider to compare before and after image treatments."><ImageComparisonDemo /></DemoCard>
      <DemoCard title="Image effects" description="Apply a few local filter effects to an illustration."><ImageEffectsDemo /></DemoCard>
      <DemoCard title="Image grid" description="A responsive grid of locally-rendered image tiles."><ImageGridDemo /></DemoCard>
      <DemoCard title="Image magnifier glass" description="Move the pointer to inspect an enlarged part of the image."><ImageMagnifierDemo /></DemoCard>
      <DemoCard title="Image overlay" description="A persistent image overlay with a caption."><ImageOverlayDemo variant="base" /></DemoCard>
      <DemoCard title="Image overlay fade" description="Fade the caption overlay in on hover or focus."><ImageOverlayDemo variant="fade" /></DemoCard>
      <DemoCard title="Image overlay icon" description="Reveal an icon overlay on hover or focus."><ImageOverlayDemo variant="icon" /></DemoCard>
      <DemoCard title="Image overlay slide" description="Slide an image caption up from the bottom."><ImageOverlayDemo variant="slide" /></DemoCard>
      <DemoCard title="Image overlay text" description="Reveal supporting text over the image."><ImageOverlayDemo variant="text" /></DemoCard>
      <DemoCard title="Image overlay title" description="Place a title treatment over an image."><ImageOverlayDemo variant="title" /></DemoCard>
      <DemoCard title="Image overlay zoom" description="Zoom the image while revealing its overlay."><ImageOverlayDemo variant="zoom" /></DemoCard>
      <DemoCard title="Image text" description="Combine an image with a bold editorial heading."><ImageTextDemo /></DemoCard>
      <DemoCard title="Image text blocks" description="Pair an image with supporting text content."><ImageTextBlocksDemo /></DemoCard>
      <DemoCard title="Image zoom" description="Zoom an image on hover or keyboard focus."><ImageZoomDemo /></DemoCard>
      <DemoCard title="Infinite moving cards" description="A continuously moving strip of feature cards."><InfiniteMovingCardsDemo /></DemoCard>
      <DemoCard title="Inline form" description="A compact email signup form with a submitted state."><InlineFormDemo /></DemoCard>
      <DemoCard title="Input field in navbar" description="Open a search field from the navigation bar."><InputFieldInNavbarDemo /></DemoCard>
      <DemoCard title="Input focus autowidth" description="An input expands when focused."><InputFocusAutowidthDemo /></DemoCard>
      <LComponents />
    </>
  )
}

export default IComponents

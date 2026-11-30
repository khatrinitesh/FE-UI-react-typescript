import { useState, type PointerEvent } from 'react'
import AdditionalComponents from './AdditionalComponents'
import DemoCard from './components/DemoCard'
import ThreeDCard from './components/ThreeDCard'

function usePointerTilt() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function onPointerMove(event: PointerEvent<HTMLElement>) {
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

  return {
    onPointerMove,
    onPointerLeave: resetTilt,
    style: { transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` },
  }
}

function ThreeDPin() {
  const tilt = usePointerTilt()

  return (
    <div className="pin-stage">
      <div className="pin-object" {...tilt}>
        <div className="pin-face">
          <span className="pin-label">
            DESIGN
            <br />
            IN MOTION
          </span>
          <span className="pin-caption">Move your cursor</span>
        </div>
        <div className="pin-neck" />
        <div className="pin-point" />
        <div className="pin-shadow" />
      </div>
    </div>
  )
}

function Error404() {
  return (
    <div className="error-preview">
      <span className="error-eyebrow">Oops! Page not found</span>
      <strong>404</strong>
      <p>Looks like this page took a wrong turn.</p>
      <button className="demo-button demo-button--primary" type="button">
        Back to home <span aria-hidden="true">↗</span>
      </button>
    </div>
  )
}

function AccordionDemo() {
  const questions = [
    [
      'What is this component?',
      'A simple, accessible accordion built with native disclosure controls.',
    ],
    [
      'Can I open more than one?',
      'Yes. Each section manages its own open state.',
    ],
    [
      'Does it work with a keyboard?',
      'Use Tab to focus a row, then Enter or Space to toggle it.',
    ],
  ]

  return (
    <div className="accordion-list">
      {questions.map(([question, answer]) => (
        <details className="accordion-item" key={question}>
          <summary>
            {question}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  )
}

function ActiveClassDemo() {
  const [active, setActive] = useState(false)

  return (
    <div className="demo-stack">
      <button
        aria-pressed={active}
        className={`demo-button ${active ? 'demo-button--active' : ''}`}
        onClick={() => setActive(!active)}
        type="button"
      >
        {active ? 'Active state on' : 'Activate state'}
      </button>
      <span className="demo-hint">Click to toggle the active class.</span>
    </div>
  )
}

function AddDemo() {
  const [count, setCount] = useState(0)

  return (
    <div className="counter">
      <button
        aria-label="Decrease count"
        className="counter-button"
        disabled={count === 0}
        onClick={() => setCount((value) => Math.max(0, value - 1))}
        type="button"
      >
        −
      </button>
      <output aria-live="polite" className="counter-value">
        {count}
      </output>
      <button
        aria-label="Add one"
        className="counter-button counter-button--add"
        onClick={() => setCount((value) => value + 1)}
        type="button"
      >
        +
      </button>
    </div>
  )
}

function AddClassDemo() {
  const [added, setAdded] = useState(false)

  return (
    <div className="demo-stack">
      <span className={`class-chip ${added ? 'class-chip--added' : ''}`}>
        .preview-element
      </span>
      <button
        aria-pressed={added}
        className="demo-button"
        onClick={() => setAdded((value) => !value)}
        type="button"
      >
        {added ? 'Remove class' : 'Add class'}
      </button>
    </div>
  )
}

function AlertButtonsDemo() {
  const [message, setMessage] = useState('')

  return (
    <div className="demo-stack demo-stack--left">
      <div className="button-row">
        <button
          className="demo-button demo-button--success"
          onClick={() => setMessage('Saved successfully.')}
          type="button"
        >
          Success
        </button>
        <button
          className="demo-button demo-button--warning"
          onClick={() => setMessage('Please check your details.')}
          type="button"
        >
          Warning
        </button>
        <button
          className="demo-button demo-button--danger"
          onClick={() => setMessage('Something went wrong.')}
          type="button"
        >
          Error
        </button>
      </div>
      <p aria-live="polite" className="alert-feedback">
        {message || 'Choose a button to preview feedback.'}
      </p>
    </div>
  )
}

function AlertsDemo() {
  const [visible, setVisible] = useState([true, true])

  function dismiss(index: number) {
    setVisible((current) =>
      current.map((isVisible, item) => (item === index ? false : isVisible)),
    )
  }

  return (
    <div className="demo-stack demo-stack--left">
      {visible[0] && (
        <div className="inline-alert inline-alert--success" role="status">
          <span aria-hidden="true">✓</span> Your changes are saved.
          <button
            aria-label="Dismiss success alert"
            onClick={() => dismiss(0)}
            type="button"
          >
            ×
          </button>
        </div>
      )}
      {visible[1] && (
        <div className="inline-alert inline-alert--info" role="status">
          <span aria-hidden="true">i</span> A new update is available.
          <button
            aria-label="Dismiss info alert"
            onClick={() => dismiss(1)}
            type="button"
          >
            ×
          </button>
        </div>
      )}
      {!visible.some(Boolean) && (
        <button
          className="demo-button"
          onClick={() => setVisible([true, true])}
          type="button"
        >
          Restore alerts
        </button>
      )}
    </div>
  )
}

function AnimateIconsDemo() {
  return (
    <div className="icon-row">
      <button aria-label="Refresh" className="animated-icon" type="button">
        <span>⟳</span>
      </button>
      <button aria-label="Like" className="animated-icon" type="button">
        <span>♡</span>
      </button>
      <button aria-label="Sparkle" className="animated-icon" type="button">
        <span>✦</span>
      </button>
      <button aria-label="Arrow" className="animated-icon" type="button">
        <span>↗</span>
      </button>
    </div>
  )
}

function AnimatedButtonsDemo() {
  return (
    <div className="button-row">
      <button
        className="demo-button animated-button animated-button--fill"
        type="button"
      >
        Get started <span aria-hidden="true">→</span>
      </button>
      <button
        className="demo-button animated-button animated-button--shine"
        type="button"
      >
        Explore
      </button>
    </div>
  )
}

function AnimatedSearchDemo() {
  const [query, setQuery] = useState('')
  const suggestions = ['Aurora UI', 'Avatar cards', 'Accordion patterns']
  const matches = suggestions.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="search-demo">
      <label className="search-field">
        <span aria-hidden="true">⌕</span>
        <input
          aria-label="Search components"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search components..."
          value={query}
        />
        <kbd>/</kbd>
      </label>
      {query && (
        <ul className="search-results">
          {matches.length ? (
            matches.map((match) => <li key={match}>{match}</li>)
          ) : (
            <li>No matching components</li>
          )}
        </ul>
      )}
    </div>
  )
}

function AnimationDemo() {
  const [key, setKey] = useState(0)

  return (
    <div className="animation-demo">
      <div className="animation-stage">
        <div key={key} className="animation-shape" />
      </div>
      <button
        className="demo-button"
        onClick={() => setKey((value) => value + 1)}
        type="button"
      >
        Replay animation
      </button>
    </div>
  )
}

function ArrowsDemo() {
  const items = ['Design', 'Build', 'Delight']
  const [index, setIndex] = useState(0)

  return (
    <div className="arrows-demo">
      <button
        aria-label="Previous item"
        className="arrow-button"
        onClick={() =>
          setIndex((current) => (current + items.length - 1) % items.length)
        }
        type="button"
      >
        ←
      </button>
      <div aria-live="polite" className="arrow-label">
        <span>0{index + 1}</span>
        {items[index]}
      </div>
      <button
        aria-label="Next item"
        className="arrow-button"
        onClick={() => setIndex((current) => (current + 1) % items.length)}
        type="button"
      >
        →
      </button>
    </div>
  )
}

function AspectRatioDemo() {
  const [ratio, setRatio] = useState('4 / 3')

  return (
    <div className="demo-stack">
      <div className="ratio-frame" style={{ aspectRatio: ratio }}>
        <span>{ratio.replace(' / ', ':')}</span>
      </div>
      <div className="button-row">
        {['16 / 9', '4 / 3', '1 / 1'].map((value) => (
          <button
            aria-pressed={ratio === value}
            className={`ratio-option ${ratio === value ? 'ratio-option--selected' : ''}`}
            key={value}
            onClick={() => setRatio(value)}
            type="button"
          >
            {value.replace(' / ', ':')}
          </button>
        ))}
      </div>
    </div>
  )
}

function AuroraBackgroundDemo() {
  return (
    <div className="aurora-preview">
      <div className="aurora-wash" />
      <div className="aurora-copy">
        <span>NEW COLLECTION</span>
        <strong>
          Chase the
          <br />
          northern lights.
        </strong>
        <span className="aurora-cta">Discover more ↗</span>
      </div>
    </div>
  )
}

function AutocompleteDemo() {
  const [value, setValue] = useState('')
  const suggestions = ['Amsterdam', 'Copenhagen', 'Lisbon', 'Melbourne', 'Tokyo']

  return (
    <div className="demo-stack demo-stack--left">
      <label className="field-label" htmlFor="city-autocomplete">
        Choose a destination
      </label>
      <input
        autoComplete="off"
        className="text-field"
        id="city-autocomplete"
        list="city-suggestions"
        onChange={(event) => setValue(event.target.value)}
        placeholder="Start typing a city..."
        value={value}
      />
      <datalist id="city-suggestions">
        {suggestions.map((city) => (
          <option key={city} value={city} />
        ))}
      </datalist>
      <span aria-live="polite" className="demo-hint">
        {value ? `Selected: ${value}` : 'Suggestions appear as you type.'}
      </span>
    </div>
  )
}

type AvatarProps = {
  name: string
  background: string
  skin: string
  hair: string
}

function AvatarImage({ name, background, skin, hair }: AvatarProps) {
  const id = name.toLowerCase().replaceAll(' ', '-')

  return (
    <svg
      aria-label={`${name} avatar`}
      className="avatar-image"
      role="img"
      viewBox="0 0 80 80"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={background} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity=".4" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" fill={`url(#${id}-bg)`} r="40" />
      <path d="M12 80c2-17 13-25 28-25s26 8 28 25" fill={hair} />
      <path d="M31 49h18v13H31z" fill={skin} />
      <ellipse cx="40" cy="36" fill={skin} rx="17" ry="21" />
      <path
        d="M23 35c-3-18 7-26 19-25 13 1 19 11 15 26l-4-10c-9 2-17-1-24-6l-3 15z"
        fill={hair}
      />
      <circle cx="34" cy="37" fill="#263238" r="1.5" />
      <circle cx="47" cy="37" fill="#263238" r="1.5" />
      <path
        d="M36 45q4 3 8 0"
        fill="none"
        stroke="#9e5550"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function AvatarImagesDemo() {
  const people = [
    { name: 'Maya Chen', background: '#c4e7e1', skin: '#e8b99b', hair: '#263d46' },
    { name: 'Noah Williams', background: '#f5d5b9', skin: '#8b5a45', hair: '#20262d' },
    { name: 'Sofia Alvarez', background: '#ded3f4', skin: '#d89b76', hair: '#352631' },
  ]

  return (
    <div className="avatar-demo">
      <div className="avatar-stack">
        {people.map((person) => (
          <AvatarImage key={person.name} {...person} />
        ))}
        <span className="avatar-more">+4</span>
      </div>
      <div>
        <strong>Creative team</strong>
        <span>7 members online</span>
      </div>
    </div>
  )
}

function BackgroundBeamsWithCollisionDemo() {
  const [collided, setCollided] = useState(false)

  return (
    <div className={`beam-stage ${collided ? 'beam-stage--collided' : ''}`}>
      <div className="beam-grid" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <span className="beam-column" key={index} style={{ left: `${15 + index * 17}%` }} />
        ))}
      </div>
      <span className="beam-floor" aria-hidden="true" />
      <span className="beam-impact" aria-hidden="true" />
      <button
        className="beam-trigger"
        onClick={() => setCollided((value) => !value)}
        type="button"
      >
        {collided ? 'Reset beams' : 'Trigger collision'}
      </button>
    </div>
  )
}

function BackgroundBoxesDemo() {
  return (
    <div className="background-boxes" aria-label="Grid of glowing background boxes">
      {Array.from({ length: 16 }, (_, index) => (
        <div className="background-box" key={index}>
          <span>{String(index + 1).padStart(2, '0')}</span>
        </div>
      ))}
    </div>
  )
}

function BackgroundLinesDemo() {
  return (
    <div className="background-lines">
      <div className="background-lines-copy">
        <span>LINES IN MOTION</span>
        <strong>Quietly<br />inspiring.</strong>
      </div>
    </div>
  )
}

function BannerDemo() {
  const [visible, setVisible] = useState(true)

  return visible ? (
    <div className="banner-demo" role="status">
      <span className="banner-spark" aria-hidden="true">✦</span>
      <p><strong>Spring collection is here.</strong> Take a first look at what’s new.</p>
      <a href="#component-grid">Explore <span aria-hidden="true">→</span></a>
      <button aria-label="Dismiss banner" onClick={() => setVisible(false)} type="button">×</button>
    </div>
  ) : (
    <button className="demo-button" onClick={() => setVisible(true)} type="button">Show banner again</button>
  )
}

function BentoGridDemo() {
  return (
    <div className="bento-grid">
      <div className="bento-tile bento-tile--large">
        <span>01 / FEATURE</span>
        <strong>Make room<br />for ideas.</strong>
        <i aria-hidden="true">✳</i>
      </div>
      <div className="bento-tile bento-tile--accent">
        <span>02 / COLOR</span>
        <strong>Fresh<br />perspective</strong>
      </div>
      <div className="bento-tile bento-tile--small">
        <span>03 / NOTES</span>
        <strong>Less, but better.</strong>
      </div>
    </div>
  )
}

function BigHeaderDemo() {
  return (
    <div className="big-header-demo">
      <span>INDEPENDENT CREATIVE STUDIO · EST. 2018</span>
      <h3>Ideas made<br /><em>visible.</em></h3>
      <p>Thoughtful design for a world that keeps moving.</p>
      <a href="#component-grid">Meet the studio <span aria-hidden="true">↗</span></a>
    </div>
  )
}

function BlackAndWhiteImageDemo() {
  return (
    <div className="bw-image-frame">
      <svg
        aria-label="Black and white illustration of a mountain landscape"
        className="bw-landscape"
        role="img"
        viewBox="0 0 640 360"
      >
        <rect width="640" height="360" fill="#d8d8d4" />
        <circle cx="470" cy="90" r="44" fill="#f3f3ef" />
        <path d="M0 260 155 95l120 135L394 76l246 220v64H0z" fill="#5b5e5c" />
        <path d="m155 95 50 58-38-10-25 23-19-25zm239-19 60 80-42-13-34 30-28-33z" fill="#eee" />
        <path d="M0 282q130-36 250 0t250 0 140 2v76H0z" fill="#282b2a" />
        <path d="M0 314q122-26 244 0t244 0 152 0v46H0z" fill="#171a19" />
      </svg>
      <span className="image-caption">A quieter kind of wild.</span>
    </div>
  )
}

function BlockButtonsDemo() {
  return (
    <div className="block-buttons">
      <button className="block-button block-button--dark" type="button">Create a project <span>↗</span></button>
      <button className="block-button" type="button">View our work <span>→</span></button>
      <button className="block-button block-button--soft" type="button">Get in touch <span>✦</span></button>
    </div>
  )
}

function BlogLayoutDemo() {
  return (
    <article className="blog-card">
      <div className="blog-art" aria-hidden="true">
        <span>FIELD NOTES</span>
        <div />
      </div>
      <div className="blog-copy">
        <div className="blog-meta"><span>DESIGN</span><span>6 MIN READ</span></div>
        <h3>Finding clarity in the everyday</h3>
        <p>Small observations can lead to the most meaningful ideas.</p>
        <a href="#component-grid">Read the story <span aria-hidden="true">→</span></a>
      </div>
    </article>
  )
}

function BlurBackgroundImageDemo() {
  return (
    <div className="blur-image-demo">
      <div className="blur-image-scene" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="blur-overlay-card">
        <span>WEEKEND JOURNAL</span>
        <strong>Somewhere<br />slow.</strong>
        <a href="#component-grid">Explore the guide ↗</a>
      </div>
    </div>
  )
}

function BodyTextDemo() {
  return (
    <div className="body-text-demo">
      <p className="body-text-lead">Good design is felt before it is noticed.</p>
      <p>It lives in the little details: the pause before a page appears, the room around a headline, the way a color makes you feel.</p>
      <a href="#component-grid">A note on intentional design <span aria-hidden="true">↗</span></a>
    </div>
  )
}

function BorderAroundImageDemo() {
  return (
    <div className="border-image-wrap">
      <svg aria-label="Abstract botanical illustration" role="img" viewBox="0 0 360 220">
        <defs>
          <linearGradient id="botanical-bg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#d7e9dc" />
            <stop offset="100%" stopColor="#8fb9a4" />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill="url(#botanical-bg)" />
        <path d="M183 226c3-67-11-104-52-161m56 160c3-61 20-112 70-160" fill="none" stroke="#31594c" strokeWidth="5" />
        <ellipse cx="106" cy="89" fill="#477e67" rx="38" ry="17" transform="rotate(42 106 89)" />
        <ellipse cx="246" cy="92" fill="#5e9271" rx="42" ry="18" transform="rotate(-43 246 92)" />
        <ellipse cx="145" cy="151" fill="#3e735e" rx="35" ry="15" transform="rotate(24 145 151)" />
        <ellipse cx="225" cy="151" fill="#78a987" rx="35" ry="15" transform="rotate(-24 225 151)" />
        <circle cx="180" cy="50" r="12" fill="#e2bb70" />
      </svg>
      <span>GROW WITH INTENTION</span>
    </div>
  )
}

function BorderFrameDemo() {
  return (
    <div className="frame-outer">
      <div className="frame-inner">
        <span>EST. 2025</span>
        <strong>Make<br /><em>space.</em></strong>
        <span className="frame-symbol" aria-hidden="true">✳</span>
        <span className="frame-footer">A STUDIO FOR GOOD IDEAS</span>
      </div>
    </div>
  )
}

function BottomBorderNavLinksDemo() {
  const [selected, setSelected] = useState('Overview')
  const links = ['Overview', 'Work', 'About']

  return (
    <nav aria-label="Section navigation" className="underlined-nav">
      {links.map((link) => (
        <button
          aria-current={selected === link ? 'page' : undefined}
          className={selected === link ? 'underlined-nav-link is-selected' : 'underlined-nav-link'}
          key={link}
          onClick={() => setSelected(link)}
          type="button"
        >
          {link}
        </button>
      ))}
    </nav>
  )
}

function BottomNavigationDemo() {
  const [selected, setSelected] = useState('Home')
  const items = [
    { name: 'Home', icon: '⌂' },
    { name: 'Explore', icon: '◉' },
    { name: 'Saved', icon: '♡' },
    { name: 'Profile', icon: '○' },
  ]

  return (
    <nav aria-label="Primary navigation" className="bottom-nav">
      {items.map(({ name, icon }) => (
        <button
          aria-current={selected === name ? 'page' : undefined}
          className={selected === name ? 'bottom-nav-item is-selected' : 'bottom-nav-item'}
          key={name}
          onClick={() => setSelected(name)}
          type="button"
        >
          <span aria-hidden="true">{icon}</span>
          {name}
        </button>
      ))}
    </nav>
  )
}

function BreadcrumbsDemo() {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <a href="#component-grid">Home</a>
      <span aria-hidden="true">/</span>
      <a href="#component-grid">Journal</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Design notes</span>
    </nav>
  )
}

function BrowserWindowDemo() {
  return (
    <div className="browser-window">
      <div className="browser-toolbar">
        <span /><span /><span />
        <div className="browser-address">studio.example / work</div>
      </div>
      <div className="browser-page">
        <div className="browser-page-nav"><strong>FORM</strong><span>Work&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></div>
        <div className="browser-page-copy">
          <span>SELECTED WORK · 2025</span>
          <strong>Built for<br />what's next.</strong>
          <i />
        </div>
      </div>
    </div>
  )
}

function BulletColorDemo() {
  return (
    <ul className="color-bullet-list">
      <li><span className="bullet-dot bullet-dot--mint" />Thoughtfully made</li>
      <li><span className="bullet-dot bullet-dot--blue" />Easy to adapt</li>
      <li><span className="bullet-dot bullet-dot--amber" />Ready to explore</li>
    </ul>
  )
}

function BulletListDemo() {
  return (
    <ul className="check-list">
      <li><span aria-hidden="true">✓</span><div><strong>Start with the essentials</strong><small>Build a clear foundation.</small></div></li>
      <li><span aria-hidden="true">✓</span><div><strong>Make it your own</strong><small>Adjust details to fit your needs.</small></div></li>
      <li><span aria-hidden="true">✓</span><div><strong>Share it with the world</strong><small>Thoughtful work travels far.</small></div></li>
    </ul>
  )
}

function ButtonGroupDemo() {
  const [selected, setSelected] = useState('Day')
  const options = ['Day', 'Week', 'Month']

  return (
    <div aria-label="Date range" className="button-group" role="group">
      {options.map((option) => (
        <button
          aria-pressed={selected === option}
          className={selected === option ? 'button-group-item is-selected' : 'button-group-item'}
          key={option}
          onClick={() => setSelected(option)}
          type="button"
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function ComponentGallery() {
  return (
    <main className="min-h-screen px-5 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-col gap-6 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-font12 font-semibold uppercase tracking-[0.22em] text-theme5">
              UI playground · 268 interactive examples
            </p>
            <h1 className="text-font50 font-semibold leading-tight tracking-[-0.045em] text-slate-950">
              Components, with a little character.
            </h1>
            <p className="mt-3 max-w-2xl text-font16 leading-relaxed text-slate-600">
              A hands-on collection of effects and everyday interface patterns.
              Try the controls, hover states, and responsive previews.
            </p>
          </div>
          <a className="gallery-link" href="#component-grid">
            Explore components <span aria-hidden="true">↓</span>
          </a>
        </header>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" id="component-grid">
          <DemoCard title="3D Card" description="Move your pointer to tilt the card and shift the light.">
            <ThreeDCard />
          </DemoCard>
          <DemoCard title="3D Pin" description="A floating pin with a responsive 3D tilt.">
            <ThreeDPin />
          </DemoCard>
          <DemoCard title="404 Error" description="A friendly not-found state with a clear way back.">
            <Error404 />
          </DemoCard>
          <DemoCard title="Accordion" description="Keyboard-friendly expandable content.">
            <AccordionDemo />
          </DemoCard>
          <DemoCard title="ActiveClass" description="Toggle an active state on a component.">
            <ActiveClassDemo />
          </DemoCard>
          <DemoCard title="Add" description="A small counter with bounded decrement and increment.">
            <AddDemo />
          </DemoCard>
          <DemoCard title="AddClass" description="Apply and remove a class from the preview element.">
            <AddClassDemo />
          </DemoCard>
          <DemoCard title="Alert Buttons" description="Trigger success, warning, and error feedback.">
            <AlertButtonsDemo />
          </DemoCard>
          <DemoCard title="Alerts" description="Dismissible status banners with restore behavior.">
            <AlertsDemo />
          </DemoCard>
          <DemoCard title="Animate Icons" description="Hover over each icon to see its motion.">
            <AnimateIconsDemo />
          </DemoCard>
          <DemoCard title="Animated Buttons" description="Buttons with fill and shine hover effects.">
            <AnimatedButtonsDemo />
          </DemoCard>
          <DemoCard title="Animated Search" description="Search input with filtered live suggestions.">
            <AnimatedSearchDemo />
          </DemoCard>
          <DemoCard title="Animation" description="Replay a CSS animation on demand.">
            <AnimationDemo />
          </DemoCard>
          <DemoCard title="Arrows" description="Navigate through a small carousel of labels.">
            <ArrowsDemo />
          </DemoCard>
          <DemoCard title="Aspect Ratio" description="Switch the preview between common ratios.">
            <AspectRatioDemo />
          </DemoCard>
          <DemoCard title="Aurora Background" description="A layered aurora gradient backdrop.">
            <AuroraBackgroundDemo />
          </DemoCard>
          <DemoCard title="Autocomplete" description="Choose a destination from native suggestions.">
            <AutocompleteDemo />
          </DemoCard>
          <DemoCard title="Avatar Images" description="Stacked, locally-rendered illustrated profile avatars.">
            <AvatarImagesDemo />
          </DemoCard>
          <DemoCard title="Background Beams With Collision" description="Trigger a glowing beam collision effect.">
            <BackgroundBeamsWithCollisionDemo />
          </DemoCard>
          <DemoCard title="Background Boxes" description="Hover over the grid to illuminate individual boxes.">
            <BackgroundBoxesDemo />
          </DemoCard>
          <DemoCard title="Background Lines" description="A calm linear backdrop with a subtle drift.">
            <BackgroundLinesDemo />
          </DemoCard>
          <DemoCard title="Banner" description="A dismissible announcement banner.">
            <BannerDemo />
          </DemoCard>
          <DemoCard title="Bento Grid" description="A compact asymmetric tile layout.">
            <BentoGridDemo />
          </DemoCard>
          <DemoCard title="Big Header" description="An oversized editorial header with supporting links.">
            <BigHeaderDemo />
          </DemoCard>
          <DemoCard title="Black and White Image" description="A locally-rendered landscape with monochrome styling.">
            <BlackAndWhiteImageDemo />
          </DemoCard>
          <DemoCard title="Block Buttons" description="Full-width buttons for clear stacked actions.">
            <BlockButtonsDemo />
          </DemoCard>
          <DemoCard title="Blog Layout" description="A compact article preview with metadata and link.">
            <BlogLayoutDemo />
          </DemoCard>
          <DemoCard title="Blur Background Image" description="A frosted content panel over a softened scene.">
            <BlurBackgroundImageDemo />
          </DemoCard>
          <DemoCard title="Body Text" description="An example of a readable editorial text hierarchy.">
            <BodyTextDemo />
          </DemoCard>
          <DemoCard title="Border Around Image" description="An illustration with a decorative offset frame.">
            <BorderAroundImageDemo />
          </DemoCard>
          <DemoCard title="Border Frame" description="A minimal framed title treatment.">
            <BorderFrameDemo />
          </DemoCard>
          <DemoCard title="Bottom Border Nav Links" description="A simple navigation with an active underline.">
            <BottomBorderNavLinksDemo />
          </DemoCard>
          <DemoCard title="Bottom Navigation" description="A compact, selectable mobile navigation bar.">
            <BottomNavigationDemo />
          </DemoCard>
          <DemoCard title="Breadcrumbs" description="A semantic breadcrumb trail for page hierarchy.">
            <BreadcrumbsDemo />
          </DemoCard>
          <DemoCard title="Browser Window" description="A browser-frame mockup for presenting a page preview.">
            <BrowserWindowDemo />
          </DemoCard>
          <DemoCard title="Bullet Color" description="Lists with custom colored bullet markers.">
            <BulletColorDemo />
          </DemoCard>
          <DemoCard title="Bullet List" description="A styled checklist with supporting descriptions.">
            <BulletListDemo />
          </DemoCard>
          <DemoCard title="Button Group" description="A segmented control with a selected option.">
            <ButtonGroupDemo />
          </DemoCard>
          <AdditionalComponents />
        </div>
        <footer className="py-10 text-center text-font12 text-slate-400">
          Built with React, Tailwind CSS, and a little imagination.
        </footer>
      </div>
    </main>
  )
}

export default ComponentGallery

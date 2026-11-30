import { useRef, useState, type UIEvent } from 'react'
import DemoCard from './components/DemoCard'
import IComponents from './IComponents'

const scrollSections = [
  { id: 'intro', label: 'Intro' },
  { id: 'details', label: 'Details' },
  { id: 'finish', label: 'Finish' },
]

function HeadlinesAnimationDemo() {
  return (
    <div className="headlines-animation-demo">
      <span>WORDS IN MOTION / 01</span>
      <strong><i>Ideas</i><i>become</i><i>something real.</i></strong>
    </div>
  )
}

function HeroHighlightDemo() {
  return (
    <div className="hero-highlight-demo">
      <span>THE CREATIVE PRACTICE</span>
      <h3>Make room for <em>good ideas.</em></h3>
      <p>Thoughtful work starts with a little curiosity.</p>
      <button type="button">Explore the studio <span aria-hidden="true">↗</span></button>
    </div>
  )
}

function HeroImageDemo() {
  return (
    <div className="hero-image-demo">
      <svg aria-label="Abstract landscape illustration with sun and rolling hills" role="img" viewBox="0 0 640 300">
        <defs>
          <linearGradient id="hero-sky" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#dcebe1" />
            <stop offset="100%" stopColor="#f4e3c9" />
          </linearGradient>
          <linearGradient id="hero-hills" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#648d73" />
            <stop offset="100%" stopColor="#345b4b" />
          </linearGradient>
        </defs>
        <path d="M0 0h640v300H0z" fill="url(#hero-sky)" />
        <circle cx="466" cy="94" fill="#f3bd75" r="43" />
        <path d="M0 217c99-77 189-67 270-7s160 56 370-33v123H0z" fill="#a9c5a5" />
        <path d="M0 254c139-82 204-39 296-10s193-14 344-83v139H0z" fill="url(#hero-hills)" />
        <path d="M0 276c127-39 200-6 290 8s230-2 350-42v58H0z" fill="#284c40" />
      </svg>
      <div><span>FIELD NOTES / 2026</span><strong>Find your<br />own horizon.</strong></div>
    </div>
  )
}

function HideDemo() {
  const [visible, setVisible] = useState(true)
  return (
    <div className="hide-demo">
      <button className="demo-button" onClick={() => setVisible((value) => !value)} type="button">
        {visible ? 'Hide message' : 'Show message'}
      </button>
      <p aria-live="polite" className={visible ? '' : 'is-hidden'}>
        A small message that can be shown or hidden.
      </p>
    </div>
  )
}

function HideNavbarOnScrollDemo() {
  const previousTop = useRef(0)
  const [hidden, setHidden] = useState(false)

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const scrollTop = event.currentTarget.scrollTop
    setHidden(scrollTop > 40 && scrollTop > previousTop.current)
    previousTop.current = scrollTop
  }

  return (
    <div className="hide-navbar-scroll-demo" onScroll={handleScroll}>
      <nav className={hidden ? 'is-hidden' : ''} aria-label="Scroll demo navigation">
        <strong>FIELD / NOTES</strong><span>STUDIO JOURNAL</span>
      </nav>
      <div className="hide-navbar-scroll-content">
        <strong>Scroll down<br />to tuck away<br />the navigation.</strong>
        <p>Scroll upward to bring it back.</p>
        {[1, 2, 3].map((item) => <span key={item}>A little more room for the story. / 0{item}</span>)}
      </div>
    </div>
  )
}

function HideScrollbarDemo() {
  return (
    <div className="hide-scrollbar-demo">
      <strong>Keep scrolling, lose the scrollbar.</strong>
      {['A quiet morning', 'A new perspective', 'A small discovery', 'A fresh start'].map((item, index) => (
        <p key={item}><span>0{index + 1}</span>{item}</p>
      ))}
    </div>
  )
}

function HighlightNavOnDivScrollDemo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(scrollSections[0].id)

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const container = event.currentTarget
    const currentSection = [...scrollSections].reverse().find((section) => {
      const element = container.querySelector<HTMLElement>(`[data-scroll-section="${section.id}"]`)
      return element && element.getBoundingClientRect().top <= container.getBoundingClientRect().top + 40
    })
    if (currentSection) setActive(currentSection.id)
  }

  function navigateTo(id: string) {
    const container = containerRef.current
    const section = container?.querySelector<HTMLElement>(`[data-scroll-section="${id}"]`)
    if (container && section) {
      const top = container.scrollTop + section.getBoundingClientRect().top - container.getBoundingClientRect().top
      container.scrollTo({ top, behavior: 'smooth' })
      setActive(id)
    }
  }

  return (
    <div className="highlight-nav-scroll-demo">
      <nav aria-label="Preview sections">
        {scrollSections.map((section) => (
          <button aria-current={active === section.id ? 'location' : undefined} className={active === section.id ? 'is-active' : ''} key={section.id} onClick={() => navigateTo(section.id)} type="button">
            {section.label}
          </button>
        ))}
      </nav>
      <div className="highlight-nav-scroll-content" onScroll={handleScroll} ref={containerRef}>
        {scrollSections.map((section, index) => (
          <section data-scroll-section={section.id} key={section.id}>
            <span>0{index + 1} / {section.label.toUpperCase()}</span>
            <strong>{['A clear beginning.', 'The details matter.', 'Bring it all together.'][index]}</strong>
            <p>Scroll this panel to update the selected section above.</p>
          </section>
        ))}
      </div>
    </div>
  )
}

function HorizontalLineWordsDemo() {
  return (
    <div className="horizontal-line-words-demo">
      <span>OR CONTINUE WITH</span>
    </div>
  )
}

function HorizontalScrollMenuDemo() {
  const menuRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState('All')
  const items = ['All', 'Identity', 'Digital', 'Editorial', 'Packaging', 'Campaigns']

  function scrollMenu(direction: number) {
    menuRef.current?.scrollBy({ left: direction * 150, behavior: 'smooth' })
  }

  return (
    <div className="horizontal-scroll-menu-demo">
      <button aria-label="Scroll menu left" onClick={() => scrollMenu(-1)} type="button">←</button>
      <div ref={menuRef}>
        {items.map((item) => <button aria-pressed={active === item} className={active === item ? 'is-active' : ''} key={item} onClick={() => setActive(item)} type="button">{item}</button>)}
      </div>
      <button aria-label="Scroll menu right" onClick={() => scrollMenu(1)} type="button">→</button>
    </div>
  )
}

function HotspotDemo() {
  const [active, setActive] = useState<number | null>(null)
  const hotspots = [
    { id: 1, x: '27%', y: '42%', label: 'Soft, sculpted form' },
    { id: 2, x: '68%', y: '60%', label: 'Natural oak finish' },
  ]

  return (
    <div className="hotspot-demo">
      <div className="hotspot-art">
        <span className="hotspot-sun" />
        <span className="hotspot-vase" />
        <span className="hotspot-table" />
        {hotspots.map((hotspot) => (
          <button aria-label={`Show detail: ${hotspot.label}`} aria-pressed={active === hotspot.id} className="hotspot-point" key={hotspot.id} onClick={() => setActive(active === hotspot.id ? null : hotspot.id)} style={{ left: hotspot.x, top: hotspot.y }} type="button">
            +
          </button>
        ))}
        {active !== null && <span className="hotspot-label">{hotspots.find((hotspot) => hotspot.id === active)?.label}</span>}
      </div>
      <small>Select a marker to explore the details.</small>
    </div>
  )
}

function HoverBorderGradientDemo() {
  return <button className="hover-border-gradient-demo" type="button"><span>Hover for a little color</span></button>
}

function HoverDropdownsDemo() {
  const [open, setOpen] = useState(false)

  return (
    <nav aria-label="Hover dropdown preview" className="hover-dropdowns-demo">
      <button aria-controls="hover-dropdown-menu" aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">Discover <span aria-hidden="true">⌄</span></button>
      <div className={open ? 'is-open' : ''} id="hover-dropdown-menu">
        <a href="#component-grid">Our approach <span>01</span></a>
        <a href="#component-grid">Selected work <span>02</span></a>
        <a href="#component-grid">Studio journal <span>03</span></a>
      </div>
    </nav>
  )
}

function HoverSidenavButtonsDemo() {
  return (
    <nav aria-label="Hover side navigation" className="hover-sidenav-demo">
      {[
        ['⌂', 'Overview'],
        ['▦', 'Projects'],
        ['⚙', 'Settings'],
      ].map(([icon, label]) => <button key={label} type="button"><span aria-hidden="true">{icon}</span><strong>{label}</strong></button>)}
    </nav>
  )
}

function HoverTabsDemo() {
  const tabs = ['Overview', 'Details', 'Reviews']
  const [active, setActive] = useState(tabs[0])

  return (
    <div className="hover-tabs-demo">
      <div role="tablist" aria-label="Product information">
        {tabs.map((tab) => <button aria-selected={active === tab} className={active === tab ? 'is-active' : ''} key={tab} onFocus={() => setActive(tab)} onMouseEnter={() => setActive(tab)} onClick={() => setActive(tab)} role="tab" type="button">{tab}</button>)}
      </div>
      <p role="tabpanel">{active === 'Overview' ? 'A thoughtful collection for everyday rituals.' : active === 'Details' ? 'Made with considered materials and lasting forms.' : 'Loved for its simplicity and quiet character.'}</p>
    </div>
  )
}

function CenterVerticallyTextDemo() {
  return (
    <div className="center-vertically-text-demo">
      <div><span>01 / ALIGNMENT</span><strong>Centered<br />with flexbox.</strong><small>Even when the text wraps.</small></div>
    </div>
  )
}

function CenterImageDemo() {
  return (
    <div className="center-image-demo">
      <svg aria-label="Abstract flower illustration" role="img" viewBox="0 0 120 120">
        <circle cx="60" cy="60" fill="#f1c47f" r="12" />
        <g fill="#78a88a">
          <ellipse cx="60" cy="34" rx="12" ry="25" />
          <ellipse cx="60" cy="86" rx="12" ry="25" />
          <ellipse cx="34" cy="60" rx="25" ry="12" />
          <ellipse cx="86" cy="60" rx="25" ry="12" />
        </g>
        <circle cx="60" cy="60" fill="#e1a45c" r="7" />
      </svg>
      <span>Centered in its container</span>
    </div>
  )
}

function DisableResizeGrabberDemo() {
  return (
    <div className="disable-resize-demo">
      <label htmlFor="fixed-resize-textarea">Resize disabled</label>
      <textarea defaultValue="This text area keeps a fixed size." id="fixed-resize-textarea" />
      <small>CSS: resize: none</small>
    </div>
  )
}

function RemoveNumberArrowsDemo() {
  const [quantity, setQuantity] = useState(2)
  return (
    <label className="remove-number-arrows-demo">
      Quantity
      <input aria-label="Quantity" max="9" min="1" onChange={(event) => setQuantity(Number(event.target.value))} type="number" value={quantity} />
      <small>Number input with its spinner hidden</small>
    </label>
  )
}

function CenterUnknownHeightsDemo() {
  return (
    <div className="center-unknown-heights-demo">
      <div><span>SHORT NOTE</span><strong>Aligned to the middle.</strong></div>
      <div><span>LONGER NOTE</span><strong>Flexbox centers items of unknown heights alongside one another.</strong><small>No fixed height needed.</small></div>
    </div>
  )
}

function CenterUnknownHeightsCodebaseDemo() {
  return (
    <div className="center-unknown-heights-codebase">
      <header><span>alignment.css</span><i aria-hidden="true">•••</i></header>
      <pre><code><span>.row</span> {'{'}
  display: <em>flex</em>;
  align-items: <em>center</em>;
  gap: 1rem;
{'}'}</code></pre>
      <footer>UNKNOWN HEIGHTS · CENTERED</footer>
    </div>
  )
}

function HComponents() {
  return (
    <>
      <DemoCard title="Headlines animation text effect" description="A staggered headline animation with reduced-motion support."><HeadlinesAnimationDemo /></DemoCard>
      <DemoCard title="Hero Highlight" description="A compact hero with a highlighted phrase and call to action."><HeroHighlightDemo /></DemoCard>
      <DemoCard title="Hero image" description="An illustrated landscape hero with layered text."><HeroImageDemo /></DemoCard>
      <DemoCard title="Hide" description="Toggle the visibility of a message."><HideDemo /></DemoCard>
      <DemoCard title="Hide navbar on scroll" description="The navigation hides while scrolling down and returns while scrolling up."><HideNavbarOnScrollDemo /></DemoCard>
      <DemoCard title="Hide scrollbar" description="A scrollable list with its scrollbar visually hidden."><HideScrollbarDemo /></DemoCard>
      <DemoCard title="Highlight nav on div scroll" description="The selected section link updates as its panel scrolls."><HighlightNavOnDivScrollDemo /></DemoCard>
      <DemoCard title="Horizontal line with words in the middle overlaying" description="A centered label layered over a horizontal divider."><HorizontalLineWordsDemo /></DemoCard>
      <DemoCard title="Horizontal scroll menu" description="Scroll through a row of selectable menu items."><HorizontalScrollMenuDemo /></DemoCard>
      <DemoCard title="Hotspot" description="Select markers to reveal details on an illustrated scene."><HotspotDemo /></DemoCard>
      <DemoCard title="Hover Border Gradient" description="A gradient border appears on hover or keyboard focus."><HoverBorderGradientDemo /></DemoCard>
      <DemoCard title="Hover dropdowns" description="Reveal a menu on hover or focus."><HoverDropdownsDemo /></DemoCard>
      <DemoCard title="Hover sidenav buttons" description="Expandable labels appear when side navigation buttons are hovered."><HoverSidenavButtonsDemo /></DemoCard>
      <DemoCard title="Hover tabs" description="Hover, focus, or select a tab to change its panel."><HoverTabsDemo /></DemoCard>
      <DemoCard title="How do vertically center text" description="Use flex alignment to center text in a fixed-height panel."><CenterVerticallyTextDemo /></DemoCard>
      <DemoCard title="How to center an image in a div" description="Center an illustration with a flex container."><CenterImageDemo /></DemoCard>
      <DemoCard title="How to disable the resize grabber" description="Disable manual resizing on a textarea with CSS."><DisableResizeGrabberDemo /></DemoCard>
      <DemoCard title="How to remove the arrows from input type number" description="Hide number-input spinner controls while retaining numeric input."><RemoveNumberArrowsDemo /></DemoCard>
      <DemoCard title="How to vertically middle align floating elements of unknown heights Codebase" description="A code example using flexbox to center items of different heights."><CenterUnknownHeightsDemo /><CenterUnknownHeightsCodebaseDemo /></DemoCard>
      <IComponents />
    </>
  )
}

export default HComponents

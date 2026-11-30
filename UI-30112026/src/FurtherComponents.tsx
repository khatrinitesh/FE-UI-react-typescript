import { useState, type PointerEvent } from 'react'
import DemoCard from './components/DemoCard'
import GComponents from './GComponents'

type FadeMode = 'fadeIn' | 'fadeOut' | 'fadeToggle'

function FadeDemo({ mode }: { mode: FadeMode }) {
  const [visible, setVisible] = useState(mode !== 'fadeIn')
  const label = visible ? (mode === 'fadeToggle' ? 'Toggle fade' : 'Fade out') : 'Fade in'

  return (
    <div className="fade-demo">
      <div aria-hidden={!visible} className={`fade-sample ${visible ? 'is-visible' : ''}`}>A little motion goes a long way.</div>
      <button className="demo-button" onClick={() => setVisible((value) => !value)} type="button">{label}</button>
    </div>
  )
}

function FadingButtonsDemo() {
  return (
    <div className="fading-buttons">
      <button type="button">Primary action</button>
      <button type="button">Secondary action</button>
      <button type="button">Quiet action</button>
    </div>
  )
}

function FatnavDemo() {
  const [active, setActive] = useState('Studio')
  return (
    <nav aria-label="Fat navigation" className="fatnav-demo">
      <strong>FORM<span>®</span></strong>
      {['Studio', 'Work', 'Journal'].map((item) => <button className={active === item ? 'is-selected' : ''} key={item} onClick={() => setActive(item)} type="button">{item}</button>)}
      <button className="fatnav-contact" type="button">Let’s talk <span aria-hidden="true">↗</span></button>
    </nav>
  )
}

function FaviconDemo() {
  return (
    <div className="favicon-demo">
      <div className="favicon-tab"><span aria-hidden="true">✦</span><strong>Studio Journal</strong><button aria-label="Close tab" type="button">×</button></div>
      <div className="favicon-address"><span aria-hidden="true">⌂</span> studio.example/journal</div>
      <p>The tiny mark in the tab is your favicon.</p>
    </div>
  )
}

function FeatureSectionsDemo() {
  return (
    <div className="feature-sections">
      <section><span>01</span><div><strong>Made for people</strong><p>Clear choices make every interaction feel natural.</p></div><i aria-hidden="true">↗</i></section>
      <section><span>02</span><div><strong>Ready to grow</strong><p>A flexible system that moves with your work.</p></div><i aria-hidden="true">↗</i></section>
      <section><span>03</span><div><strong>Built with care</strong><p>Thoughtful details make the whole experience better.</p></div><i aria-hidden="true">↗</i></section>
    </div>
  )
}

function FieldsetLegendDemo() {
  const [selected, setSelected] = useState('Email')
  return (
    <fieldset className="fieldset-demo">
      <legend>How should we reach you?</legend>
      {['Email', 'Phone', 'Either is fine'].map((item) => <label key={item}><input checked={selected === item} name="reach-by" onChange={() => setSelected(item)} type="radio" />{item}</label>)}
    </fieldset>
  )
}

function FilterDropdownDemo() {
  const [category, setCategory] = useState('All')
  const products = [
    { name: 'Canvas tote', type: 'Accessories' },
    { name: 'Desk journal', type: 'Stationery' },
    { name: 'Metal pen', type: 'Stationery' },
  ]
  const visible = category === 'All' ? products : products.filter((item) => item.type === category)
  return (
    <div className="filter-dropdown-demo">
      <label>Category <select onChange={(event) => setCategory(event.target.value)} value={category}><option>All</option><option>Accessories</option><option>Stationery</option></select></label>
      <ul>{visible.map((item) => <li key={item.name}>{item.name}<small>{item.type}</small></li>)}</ul>
    </div>
  )
}

function FilterElementsDemo() {
  const [filter, setFilter] = useState('All')
  const entries = [
    { label: 'Forest', color: 'green' },
    { label: 'Ocean', color: 'blue' },
    { label: 'Meadow', color: 'green' },
    { label: 'Sky', color: 'blue' },
  ]
  return (
    <div className="filter-elements-demo">
      <div className="filter-pills">{['All', 'green', 'blue'].map((item) => <button className={filter === item ? 'is-selected' : ''} key={item} onClick={() => setFilter(item)} type="button">{item}</button>)}</div>
      <div className="filter-element-grid">{entries.filter((item) => filter === 'All' || item.color === filter).map((item) => <span className={`filter-element filter-element--${item.color}`} key={item.label}>{item.label}</span>)}</div>
    </div>
  )
}

function FilterListDemo() {
  const [query, setQuery] = useState('')
  const items = ['Brand guidelines', 'Color palette', 'Homepage wireframe', 'Icon library']
  return (
    <div className="filter-list-demo">
      <input aria-label="Filter list" onChange={(event) => setQuery(event.target.value)} placeholder="Filter list..." value={query} />
      <ul>{items.filter((item) => item.toLowerCase().includes(query.toLowerCase())).map((item) => <li key={item}><span aria-hidden="true">◇</span>{item}</li>)}</ul>
    </div>
  )
}

function FilterTableDemo() {
  const [filter, setFilter] = useState('All')
  const rows = [
    ['Newsletter', 'Sent'],
    ['Welcome flow', 'Draft'],
    ['Product update', 'Sent'],
  ]
  return (
    <div className="filter-table-demo">
      <select aria-label="Filter by status" onChange={(event) => setFilter(event.target.value)} value={filter}><option>All</option><option>Sent</option><option>Draft</option></select>
      <table><thead><tr><th>Campaign</th><th>Status</th></tr></thead><tbody>{rows.filter((row) => filter === 'All' || row[1] === filter).map(([name, status]) => <tr key={name}><td>{name}</td><td>{status}</td></tr>)}</tbody></table>
    </div>
  )
}

function FilterTransitionDemo() {
  const [category, setCategory] = useState('All')
  const tiles = [
    { name: 'North', color: 'sage' },
    { name: 'East', color: 'sand' },
    { name: 'South', color: 'sage' },
    { name: 'West', color: 'sand' },
  ]
  return (
    <div className="filter-transition-demo">
      <div>{['All', 'sage', 'sand'].map((item) => <button className={category === item ? 'is-selected' : ''} key={item} onClick={() => setCategory(item)} type="button">{item}</button>)}</div>
      <section>{tiles.filter((item) => category === 'All' || item.color === category).map((item) => <article className={`filter-transition-tile filter-transition-tile--${item.color}`} key={item.name}>{item.name}</article>)}</section>
    </div>
  )
}

function FindHiddenElementDemo() {
  const [visible, setVisible] = useState(false)
  return (
    <div className="find-hidden-demo">
      <div className="hidden-search"><span aria-hidden="true">⌕</span><input aria-label="Search" placeholder="Search..." /><button aria-label="Close search" onClick={() => setVisible(false)} type="button">×</button></div>
      {visible && <span className="hidden-target">You found the hidden element.</span>}
      <button className="demo-button" onClick={() => setVisible((value) => !value)} type="button">{visible ? 'Hide element' : 'Find hidden element'}</button>
    </div>
  )
}

function FixedFooterDemo() {
  return (
    <div className="fixed-footer-demo">
      <div><strong>Scrollable content</strong><p>Keep scrolling. The action stays anchored to the bottom of this panel.</p><p>More content keeps the footer in place.</p></div>
      <footer><span>2 items selected</span><button type="button">Continue →</button></footer>
    </div>
  )
}

function FixedHeaderDemo() {
  return (
    <div className="fixed-header-demo">
      <header><strong>Project notes</strong><button aria-label="More options" type="button">···</button></header>
      <div><p>Scroll the panel to see the header stay in place.</p><p>Useful navigation remains visible while content moves underneath.</p><p>Sticky positioning works within the containing panel.</p></div>
    </div>
  )
}

function FixedMenuDemo() {
  const [active, setActive] = useState('Intro')
  return (
    <div className="fixed-menu-demo">
      <nav>{['Intro', 'Details', 'Notes'].map((item) => <button className={active === item ? 'is-selected' : ''} key={item} onClick={() => setActive(item)} type="button">{item}</button>)}</nav>
      <div><strong>{active}</strong><p>This compact menu stays at the top as the preview scrolls.</p><p>Choose a link to update the visible section label.</p></div>
    </div>
  )
}

function FixedSidebarDemo() {
  const [active, setActive] = useState('Overview')
  return (
    <div className="fixed-sidebar-demo">
      <nav>{['Overview', 'Activity', 'Settings'].map((item) => <button className={active === item ? 'is-selected' : ''} key={item} onClick={() => setActive(item)} type="button">{item}</button>)}</nav>
      <section><span>WORKSPACE</span><strong>{active}</strong><p>A fixed sidebar keeps navigation close at hand.</p></section>
    </div>
  )
}

function FlexboxDemo() {
  const [vertical, setVertical] = useState(false)
  return (
    <div className="flexbox-demo">
      <div className={vertical ? 'flexbox-items is-vertical' : 'flexbox-items'}><span>One</span><span>Two</span><span>Three</span></div>
      <button className="demo-button" onClick={() => setVertical((value) => !value)} type="button">Toggle direction</button>
    </div>
  )
}

function FlickeringGridDemo() {
  return <div aria-label="Animated flickering grid" className="flickering-grid"><span>GRID / 01</span></div>
}

function FlipDemo({ kind }: { kind: 'image' | 'box' | 'card' }) {
  const [flipped, setFlipped] = useState(false)
  const label = kind === 'image' ? 'Flip an image' : kind === 'box' ? 'Flip box' : 'Flip card'
  return (
    <div className={`flip-demo flip-demo--${kind}`}>
      <button aria-pressed={flipped} className={flipped ? 'is-flipped' : ''} onClick={() => setFlipped((value) => !value)} type="button">
        <span className="flip-front">{kind === 'image' ? 'LANDSCAPE' : kind === 'box' ? 'FRONT' : 'A LITTLE SURPRISE'}</span>
        <span className="flip-back">{kind === 'image' ? 'REVERSED VIEW' : kind === 'box' ? 'BACK' : 'HELLO THERE!'}</span>
      </button>
      <small>{label} · click to turn</small>
    </div>
  )
}

function FlipbookDemo() {
  const pages = ['A good idea', 'Takes a little', 'Turning the page.']
  const [page, setPage] = useState(0)
  return (
    <div className="flipbook-demo">
      <div className="flipbook-page" key={page}><span>PAGE 0{page + 1}</span><strong>{pages[page]}</strong><i aria-hidden="true">✦</i></div>
      <div><button aria-label="Previous page" disabled={page === 0} onClick={() => setPage((value) => Math.max(0, value - 1))} type="button">←</button><small>{page + 1} / {pages.length}</small><button aria-label="Next page" disabled={page === pages.length - 1} onClick={() => setPage((value) => Math.min(pages.length - 1, value + 1))} type="button">→</button></div>
    </div>
  )
}

function FloatingDockDemo() {
  return (
    <nav aria-label="Floating dock" className="floating-dock">
      {['⌂', '◇', '✦', '○', '⚙'].map((icon, index) => <button aria-label={`Dock item ${index + 1}`} key={icon} type="button">{icon}</button>)}
    </nav>
  )
}

function FloatingImagesDemo() {
  return (
    <article className="floating-images-demo">
      <div aria-label="Left floating abstract landscape" className="float-image float-image--left" role="img"><span /></div>
      <div aria-label="Right floating abstract landscape" className="float-image float-image--right" role="img"><span /></div>
      <p>Text can flow around images that float to the left or right. This editorial treatment creates a playful rhythm while keeping the words readable and balanced.</p>
      <p>Use it sparingly for short-form content where the image adds context to the story.</p>
    </article>
  )
}

function FloatingNavbarDemo() {
  const [active, setActive] = useState('Home')
  return (
    <nav aria-label="Floating navigation" className="floating-navbar">
      <strong>FORM</strong>
      {['Home', 'Work', 'About'].map((item) => <button className={active === item ? 'is-selected' : ''} key={item} onClick={() => setActive(item)} type="button">{item}</button>)}
      <button aria-label="Open profile" className="floating-avatar" type="button">M</button>
    </nav>
  )
}

function FocusCardsDemo() {
  const [focus, setFocus] = useState(1)
  const cards = ['Quiet forms', 'Soft geometry', 'Natural light']
  return (
    <div className="focus-cards">
      {cards.map((card, index) => <button className={focus === index ? 'is-focused' : ''} key={card} onFocus={() => setFocus(index)} onMouseEnter={() => setFocus(index)} type="button"><span>0{index + 1}</span><strong>{card}</strong><small>Explore the collection ↗</small></button>)}
    </div>
  )
}

function FoldedCornerDemo() {
  return (
    <article className="folded-corner-demo">
      <span>FIELD NOTE / 08</span>
      <strong>Leave room<br />for wonder.</strong>
      <small>Hover to lift the corner</small>
    </article>
  )
}

function FollowingPointerDemo() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    setPoint({ x: event.clientX - bounds.left, y: event.clientY - bounds.top })
  }
  return <div className="following-pointer" onPointerMove={move}><span style={{ left: point.x, top: point.y }}>✦</span><strong>Follow<br />the light</strong></div>
}

function FontFaceDemo() {
  return (
    <div className="font-face-demo">
      <span>FONT FAMILY: SYSTEM + SERIF</span>
      <strong>Design<br /><em>has a voice.</em></strong>
      <p>Pairing typefaces adds contrast and personality.</p>
    </div>
  )
}

function FooterDemo() {
  return (
    <footer className="footer-demo">
      <div><strong>FORM / STUDIO</strong><span>Good work, thoughtfully made.</span></div>
      <nav><a href="#component-grid">About</a><a href="#component-grid">Journal</a><a href="#component-grid">Contact</a></nav>
      <small>© 2026 Form Studio</small>
    </footer>
  )
}

function FormOnImageDemo() {
  const [sent, setSent] = useState(false)
  return (
    <div className="form-on-image">
      <div className="form-image-art" />
      <form onSubmit={(event) => { event.preventDefault(); setSent(true) }}>
        <span>GET THE FIELD GUIDE</span>
        <strong>Make space<br />for better ideas.</strong>
        <input aria-label="Email address for field guide" placeholder="Email address" required type="email" />
        <button type="submit">{sent ? 'Sent ✓' : 'Send me the guide →'}</button>
      </form>
    </div>
  )
}

function FormValidationDemo() {
  const [status, setStatus] = useState('')
  return (
    <form className="form-validation-demo" onSubmit={(event) => { event.preventDefault(); setStatus('Everything looks good!') }}>
      <label>Email address<input placeholder="you@example.com" required type="email" /></label>
      <label>Password<input minLength={8} placeholder="At least 8 characters" required type="password" /></label>
      <button className="demo-button demo-button--primary" type="submit">Create account</button>
      <small aria-live="polite">{status || 'Both fields are required.'}</small>
    </form>
  )
}

function FormWithIconsDemo() {
  return (
    <form className="form-with-icons">
      <label><span aria-hidden="true">✉</span><input aria-label="Email" placeholder="Email address" type="email" /></label>
      <label><span aria-hidden="true">⌕</span><input aria-label="Search" placeholder="Search anything..." /></label>
      <button className="demo-button" type="button">Continue →</button>
    </form>
  )
}

function FrostedGlassDemo() {
  return (
    <div className="frosted-demo">
      <div className="frosted-orb frosted-orb--one" />
      <div className="frosted-orb frosted-orb--two" />
      <article><span>MEMBER PASS</span><strong>Good things<br />are unfolding.</strong><button type="button">Explore benefits ↗</button></article>
    </div>
  )
}

function FullHeightDemo() {
  return <div className="full-height-demo"><span>100% OF THE PREVIEW HEIGHT</span><strong>Full height<br />element</strong><small>Flex alignment keeps this centered.</small></div>
}

function FullPageBackgroundImageDemo() {
  return <div className="full-page-bg-image"><span>BACKGROUND / 01</span><strong>Room to<br />breathe.</strong></div>
}

function FullPageBackgroundContentDemo() {
  return (
    <div className="full-page-content">
      <nav><strong>LAND / STUDIO</strong><span>Menu&nbsp;&nbsp; ↗</span></nav>
      <section><small>A PLACE TO BEGIN</small><strong>Find your<br />own direction.</strong><button type="button">Explore the story</button></section>
      <footer><span>SCROLL TO DISCOVER</span><i /></footer>
    </div>
  )
}

function FullscreenNavigationDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className={`fullscreen-nav-demo ${open ? 'is-open' : ''}`}>
      <button aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">{open ? 'Close navigation ×' : 'Open full navigation +'}</button>
      <nav aria-label="Fullscreen navigation">{['01 — Home', '02 — Work', '03 — Studio', '04 — Contact'].map((item) => <a href="#component-grid" key={item}>{item}</a>)}</nav>
    </div>
  )
}

function FullscreenSearchDemo() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  return (
    <div className={`fullscreen-search-demo ${open ? 'is-open' : ''}`}>
      <button className="search-launch" onClick={() => setOpen(true)} type="button"><span aria-hidden="true">⌕</span> Search the collection</button>
      {open && <div className="search-overlay"><button aria-label="Close search" onClick={() => setOpen(false)} type="button">×</button><label><span aria-hidden="true">⌕</span><input autoFocus aria-label="Search collection" onChange={(event) => setQuery(event.target.value)} placeholder="What are you looking for?" value={query} /></label><small>{query ? `Searching for “${query}”` : 'Type to start searching.'}</small></div>}
    </div>
  )
}

function FullscreenVideoDemo() {
  const [playing, setPlaying] = useState(false)
  const [expanded, setExpanded] = useState(false)
  return (
    <div className={`fullscreen-video-demo ${expanded ? 'is-expanded' : ''}`}>
      <div className="video-scene">
        <span>FIELD STUDY / 01</span>
        <button aria-label={playing ? 'Pause video preview' : 'Play video preview'} onClick={() => setPlaying((value) => !value)} type="button">{playing ? 'Ⅱ' : '▶'}</button>
        <strong>{playing ? 'Playing preview' : 'A slower kind of day'}</strong>
        <div><i style={{ width: playing ? '68%' : '12%' }} /></div>
      </div>
      <button className="video-expand" onClick={() => setExpanded((value) => !value)} type="button">{expanded ? 'Exit fullscreen view' : 'Expand video'}</button>
    </div>
  )
}

function FullscreenWindowDemo() {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className={`fullscreen-window-demo ${expanded ? 'is-expanded' : ''}`}>
      <div className="window-titlebar"><span /><span /><span /><strong>Preview window</strong><button aria-label={expanded ? 'Restore window' : 'Expand window'} onClick={() => setExpanded((value) => !value)} type="button">{expanded ? '↙' : '↗'}</button></div>
      <div className="window-body"><small>WELCOME TO THE STUDIO</small><strong>Take a look<br />around.</strong><a href="#component-grid">Explore more →</a></div>
    </div>
  )
}

function FullWidthTableDemo() {
  return (
    <div className="full-width-table-demo">
      <table><thead><tr><th>Component</th><th>Category</th><th>Status</th><th>Owner</th><th>Updated</th></tr></thead><tbody>
        <tr><td>Navigation</td><td>Layout</td><td>Ready</td><td>Maya</td><td>Today</td></tr>
        <tr><td>Search panel</td><td>Input</td><td>Review</td><td>Noah</td><td>Yesterday</td></tr>
        <tr><td>Feature cards</td><td>Content</td><td>Ready</td><td>Sofia</td><td>Nov 26</td></tr>
      </tbody></table>
    </div>
  )
}

function FurtherComponents() {
  return (
    <>
      <DemoCard title="fadeIn" description="Reveal an element with a soft entrance."><FadeDemo mode="fadeIn" /></DemoCard>
      <DemoCard title="fadeOut" description="Fade an element away, then restore it."><FadeDemo mode="fadeOut" /></DemoCard>
      <DemoCard title="fadeToggle" description="Toggle an element's faded state."><FadeDemo mode="fadeToggle" /></DemoCard>
      <DemoCard title="Fading buttons" description="Buttons respond with a subtle opacity transition."><FadingButtonsDemo /></DemoCard>
      <DemoCard title="Fatnav" description="A bold, roomy navigation bar."><FatnavDemo /></DemoCard>
      <DemoCard title="Favicon" description="A browser tab preview with a compact brand mark."><FaviconDemo /></DemoCard>
      <DemoCard title="Feature sections" description="Three feature rows with supporting copy."><FeatureSectionsDemo /></DemoCard>
      <DemoCard title="Fieldset and Legend" description="Group related radio controls with semantic labels."><FieldsetLegendDemo /></DemoCard>
      <DemoCard title="Filter dropdown" description="Filter a product list by category."><FilterDropdownDemo /></DemoCard>
      <DemoCard title="Filter elements" description="Filter visual elements by color."><FilterElementsDemo /></DemoCard>
      <DemoCard title="Filter list" description="Search a list as you type."><FilterListDemo /></DemoCard>
      <DemoCard title="Filter table" description="Filter table rows by status."><FilterTableDemo /></DemoCard>
      <DemoCard title="Filter Transition" description="Animate tiles as a filter changes."><FilterTransitionDemo /></DemoCard>
      <DemoCard title="Find hidden element" description="Reveal a hidden search element."><FindHiddenElementDemo /></DemoCard>
      <DemoCard title="Fixed Footer" description="Keep an action bar anchored in a scrollable panel."><FixedFooterDemo /></DemoCard>
      <DemoCard title="Fixed header" description="Keep a panel header visible while content scrolls."><FixedHeaderDemo /></DemoCard>
      <DemoCard title="Fixed menu" description="A compact sticky section menu."><FixedMenuDemo /></DemoCard>
      <DemoCard title="Fixed sidebar" description="A fixed navigation rail beside scrollable content."><FixedSidebarDemo /></DemoCard>
      <DemoCard title="Flexbox" description="Switch a flex layout between row and column."><FlexboxDemo /></DemoCard>
      <DemoCard title="flickering grid" description="A softly animated grid of lights."><FlickeringGridDemo /></DemoCard>
      <DemoCard title="Flip an image" description="Flip an image-style panel on click."><FlipDemo kind="image" /></DemoCard>
      <DemoCard title="Flip box" description="Turn a box to reveal its other side."><FlipDemo kind="box" /></DemoCard>
      <DemoCard title="Flip card" description="Flip a card to reveal a message."><FlipDemo kind="card" /></DemoCard>
      <DemoCard title="Flipbook" description="Turn between simple pages in a mini flipbook."><FlipbookDemo /></DemoCard>
      <DemoCard title="Floating Dock" description="Hover over the dock icons to lift them."><FloatingDockDemo /></DemoCard>
      <DemoCard title="Floating images left and right to wrap text" description="Float illustrations around editorial copy."><FloatingImagesDemo /></DemoCard>
      <DemoCard title="Floating Navbar" description="A compact navigation that floats above the page."><FloatingNavbarDemo /></DemoCard>
      <DemoCard title="Focus Cards" description="Focus or hover to emphasize a card."><FocusCardsDemo /></DemoCard>
      <DemoCard title="Folded Corner" description="A card with a folded-corner detail."><FoldedCornerDemo /></DemoCard>
      <DemoCard title="Following pointer" description="A small decorative element follows the pointer."><FollowingPointerDemo /></DemoCard>
      <DemoCard title="Font Face" description="Pair a system sans with a locally available serif."><FontFaceDemo /></DemoCard>
      <DemoCard title="Footer" description="A compact footer with grouped links."><FooterDemo /></DemoCard>
      <DemoCard title="Form on image" description="A signup form placed over a cover image."><FormOnImageDemo /></DemoCard>
      <DemoCard title="Form Validation" description="Validate required email and password fields."><FormValidationDemo /></DemoCard>
      <DemoCard title="Form with icons" description="Inputs with leading visual icons."><FormWithIconsDemo /></DemoCard>
      <DemoCard title="Frosted glass effect" description="A translucent glass panel over colorful light."><FrostedGlassDemo /></DemoCard>
      <DemoCard title="Full height element" description="Stretch content to fill its available height."><FullHeightDemo /></DemoCard>
      <DemoCard title="Full page background image" description="A full-bleed illustrated background preview."><FullPageBackgroundImageDemo /></DemoCard>
      <DemoCard title="Full page background with content" description="Layer readable page content over a full background."><FullPageBackgroundContentDemo /></DemoCard>
      <DemoCard title="Fullscreen navigation" description="Open and close a full-panel navigation overlay."><FullscreenNavigationDemo /></DemoCard>
      <DemoCard title="Fullscreen search" description="Open a full-panel search overlay."><FullscreenSearchDemo /></DemoCard>
      <DemoCard title="Fullscreen video" description="Play a video-style preview and expand its view."><FullscreenVideoDemo /></DemoCard>
      <DemoCard title="Fullscreen window" description="Expand and restore a mock application window."><FullscreenWindowDemo /></DemoCard>
      <DemoCard title="Full-width Table Codebase" description="A wide table that can scroll on smaller screens."><FullWidthTableDemo /></DemoCard>
      <GComponents />
    </>
  )
}

export default FurtherComponents

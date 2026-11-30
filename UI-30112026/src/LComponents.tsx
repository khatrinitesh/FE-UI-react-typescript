import { useRef, useState } from 'react'
import DemoCard from './components/DemoCard'
import MComponents from './MComponents'

function LabelsDemo() {
  const [name, setName] = useState('')
  return (
    <div className="labels-demo">
      <label htmlFor="label-name">Your name</label>
      <input id="label-name" onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex" value={name} />
      <small aria-live="polite">{name ? `Hello, ${name}.` : 'The label stays connected to its field.'}</small>
    </div>
  )
}

function LampEffectDemo() {
  const [on, setOn] = useState(false)
  return (
    <div className={`lamp-effect-demo ${on ? 'is-on' : ''}`}>
      <div className="lamp-shade" />
      <div className="lamp-stem" />
      <div className="lamp-base" />
      <button aria-pressed={on} onClick={() => setOn((value) => !value)} type="button">{on ? 'Turn light off' : 'Turn light on'}</button>
    </div>
  )
}

function LensDemo() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  return (
    <div className="lens-demo" onPointerMove={(event) => {
      const bounds = event.currentTarget.getBoundingClientRect()
      setPoint({ x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 })
    }}>
      <span className="lens-orb lens-orb--one" />
      <span className="lens-orb lens-orb--two" />
      <strong>See things<br />in a new light.</strong>
      <span className="lens-glass" style={{ left: `${point.x}%`, top: `${point.y}%` }} />
    </div>
  )
}

function LightboxDemo() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  return (
    <div className="lightbox-demo">
      <button aria-label="Open landscape image in lightbox" className="lightbox-thumbnail" onClick={() => dialogRef.current?.showModal()} type="button">
        <span>VIEW IMAGE ↗</span>
      </button>
      <dialog className="lightbox-dialog" ref={dialogRef}>
        <div className="lightbox-image"><span>THE QUIET OUTDOORS</span></div>
        <button aria-label="Close lightbox" onClick={() => dialogRef.current?.close()} type="button">×</button>
      </dialog>
    </div>
  )
}

function LinkPreviewDemo() {
  return (
    <div className="link-preview-demo">
      <p>Read the story: <a href="#component-grid">A slower kind of morning <span>↗</span>
        <span className="link-preview-card"><i>FIELD NOTES / 04</i><strong>Make time<br />for noticing.</strong><small>5 min read · Studio Journal</small></span>
      </a></p>
    </div>
  )
}

function ListGridViewDemo() {
  const [view, setView] = useState<'list' | 'grid'>('grid')
  const items = ['Studio journal', 'Material library', 'Field notes']
  return (
    <div className="list-grid-view-demo">
      <div className="list-grid-controls">
        {(['grid', 'list'] as const).map((item) => <button aria-pressed={view === item} className={view === item ? 'is-active' : ''} key={item} onClick={() => setView(item)} type="button">{item === 'grid' ? '▦ Grid' : '☰ List'}</button>)}
      </div>
      <div className={`list-grid-items is-${view}`}>{items.map((item, index) => <article key={item}><span>0{index + 1}</span><strong>{item}</strong><small>Explore collection ↗</small></article>)}</div>
    </div>
  )
}

function ListGroupDemo() {
  const [active, setActive] = useState('Overview')
  const items = ['Overview', 'Activity', 'Members', 'Settings']
  return (
    <div aria-label="Account sections" className="list-group-demo" role="group">
      {items.map((item, index) => <button aria-current={active === item ? 'page' : undefined} className={active === item ? 'is-active' : ''} key={item} onClick={() => setActive(item)} type="button"><span>0{index + 1}</span>{item}<i aria-hidden="true">›</i></button>)}
    </div>
  )
}

function ListWithoutBulletsDemo() {
  return (
    <ul className="list-without-bullets-demo">
      <li><span>01</span> Thoughtful by design</li>
      <li><span>02</span> Made to last</li>
      <li><span>03</span> Easy to make your own</li>
    </ul>
  )
}

function LoadMoreDemo() {
  const [visible, setVisible] = useState(3)
  const items = ['A thoughtful beginning', 'Details that matter', 'Made for everyday', 'A little more to explore', 'Take your time']
  return (
    <div className="load-more-demo">
      <ul>{items.slice(0, visible).map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ul>
      {visible < items.length ? <button className="demo-button" onClick={() => setVisible((value) => Math.min(items.length, value + 2))} type="button">Load more ↓</button> : <small>You're all caught up.</small>}
    </div>
  )
}

function LoadersDemo() {
  return (
    <div aria-label="Loading indicators" className="loaders-demo" role="status">
      <span className="loader-ring" />
      <span className="loader-dots"><i /><i /><i /></span>
      <span className="loader-progress"><i /></span>
      <small>Preparing your workspace…</small>
    </div>
  )
}

function LoadingButtonsDemo() {
  const [loading, setLoading] = useState(false)
  function startLoading() {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1200)
  }
  return (
    <div className="loading-buttons-demo">
      <button disabled={loading} onClick={startLoading} type="button">
        {loading && <span aria-hidden="true" className="button-spinner" />}
        {loading ? 'Working…' : 'Save changes'}
      </button>
      <small aria-live="polite">{loading ? 'Please wait a moment.' : 'Click to preview a loading state.'}</small>
    </div>
  )
}

function LoginFormDemo() {
  const [message, setMessage] = useState('')
  return (
    <form className="login-form-demo" onSubmit={(event) => { event.preventDefault(); setMessage('You are signed in to the local preview.') }}>
      <strong>Welcome back</strong>
      <label>Email<input autoComplete="email" placeholder="you@example.com" required type="email" /></label>
      <label>Password<input autoComplete="current-password" minLength={6} placeholder="Your password" required type="password" /></label>
      <button type="submit">Sign in</button>
      <small aria-live="polite">{message || 'This is a local form preview.'}</small>
    </form>
  )
}

function LoginFormNavbarDemo() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  return (
    <nav aria-label="Account navigation preview" className="login-navbar-demo">
      <strong>ATELIER</strong>
      <button aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">{open ? 'Close' : 'Sign in'}</button>
      {open && <form onSubmit={(event) => { event.preventDefault(); setMessage('Welcome back!') }}>
        <label>Email<input autoComplete="email" required type="email" /></label>
        <label>Password<input autoComplete="current-password" required type="password" /></label>
        <button type="submit">Continue</button>
        <small aria-live="polite">{message || 'Local sign-in preview'}</small>
      </form>}
    </nav>
  )
}

function LComponents() {
  return (
    <>
      <DemoCard title="Labels" description="Connect a visible form label to its input."><LabelsDemo /></DemoCard>
      <DemoCard title="Lamp Effect" description="Toggle a warm light and ambient glow."><LampEffectDemo /></DemoCard>
      <DemoCard title="Lens" description="Move the pointer to shift a soft glass lens."><LensDemo /></DemoCard>
      <DemoCard title="Lightbox" description="Open an image in a dismissible native dialog."><LightboxDemo /></DemoCard>
      <DemoCard title="Link Preview" description="Reveal a small story preview on hover or focus."><LinkPreviewDemo /></DemoCard>
      <DemoCard title="List grid view" description="Switch the same content between grid and list layouts."><ListGridViewDemo /></DemoCard>
      <DemoCard title="List group" description="Select an item from a grouped navigation list."><ListGroupDemo /></DemoCard>
      <DemoCard title="List without bullets" description="A clean list with custom numbering instead of bullets."><ListWithoutBulletsDemo /></DemoCard>
      <DemoCard title="Load more" description="Append more items to a short list."><LoadMoreDemo /></DemoCard>
      <DemoCard title="Loaders" description="A set of small loading indicators."><LoadersDemo /></DemoCard>
      <DemoCard title="Loading buttons" description="Show a temporary loading state after clicking."><LoadingButtonsDemo /></DemoCard>
      <DemoCard title="Login form" description="A local sign-in form with native validation."><LoginFormDemo /></DemoCard>
      <DemoCard title="Login form in navbar" description="Open a compact sign-in form from a navigation bar."><LoginFormNavbarDemo /></DemoCard>
      <MComponents />
    </>
  )
}

export default LComponents

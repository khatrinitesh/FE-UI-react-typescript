import {
  useEffect,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import DemoCard from './components/DemoCard'
import FurtherComponents from './FurtherComponents'

function CalcDemo() {
  return (
    <div className="calc-note">
      <span>QUICK CALC</span>
      <strong>18 × 4 <i>=</i> 72</strong>
      <small>A compact calculation readout</small>
    </div>
  )
}

function CalculatorDemo() {
  const [display, setDisplay] = useState('0')
  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', 'C', '0', '=', '+']

  function press(key: string) {
    if (key === 'C') {
      setDisplay('0')
      return
    }

    if (key === '=') {
      const parts = display.match(/^(-?\d+(?:\.\d+)?)\s*([+−×÷])\s*(-?\d+(?:\.\d+)?)$/)
      if (!parts) return

      const left = Number(parts[1])
      const right = Number(parts[3])
      const result = parts[2] === '+' ? left + right
        : parts[2] === '−' ? left - right
          : parts[2] === '×' ? left * right
            : right === 0 ? NaN : left / right
      setDisplay(Number.isFinite(result) ? String(Number(result.toFixed(5))) : 'Error')
      return
    }

    setDisplay((current) => current === '0' || current === 'Error' ? key : `${current} ${key}`)
  }

  return (
    <div className="calculator-demo">
      <output aria-live="polite">{display}</output>
      <div className="calculator-keys">
        {keys.map((key) => (
          <button
            className={['÷', '×', '−', '+', '='].includes(key) ? 'is-operator' : ''}
            key={key}
            onClick={() => press(key)}
            type="button"
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  )
}

function CalendarDemo() {
  return (
    <div className="calendar-demo">
      <label htmlFor="demo-date">Choose a date</label>
      <input id="demo-date" type="date" defaultValue="2026-11-30" />
      <small>Native date picker · locale aware</small>
    </div>
  )
}

function CalloutDemo() {
  const [visible, setVisible] = useState(true)

  return visible ? (
    <aside className="callout-demo">
      <span aria-hidden="true">✦</span>
      <div>
        <strong>A small reminder</strong>
        <p>Save your changes before leaving this page.</p>
      </div>
      <button aria-label="Dismiss reminder" onClick={() => setVisible(false)} type="button">×</button>
    </aside>
  ) : (
    <button className="demo-button" onClick={() => setVisible(true)} type="button">Show reminder</button>
  )
}

function CanvasRevealEffectDemo() {
  return (
    <div className="canvas-reveal">
      <div className="canvas-reveal-grid" aria-hidden="true" />
      <span>HOVER TO REVEAL</span>
      <strong>Ideas become<br />visible here.</strong>
    </div>
  )
}

function CarRunningDemo() {
  const [running, setRunning] = useState(false)

  return (
    <div className={`car-track ${running ? 'car-track--running' : ''}`}>
      <span className="road-mark road-mark--one" />
      <span className="road-mark road-mark--two" />
      <span className="road-mark road-mark--three" />
      <span className="demo-car" aria-hidden="true">🚙</span>
      <button onClick={() => setRunning((value) => !value)} type="button">
        {running ? 'Park the car' : 'Start engine'}
      </button>
    </div>
  )
}

function CardHoverEffectDemo() {
  return (
    <article className="hover-effect-card">
      <span>01 — OBJECTS</span>
      <strong>Good things<br />take shape.</strong>
      <i aria-hidden="true">↗</i>
    </article>
  )
}

function CardSpotlightDemo() {
  const [point, setPoint] = useState({ x: 50, y: 50 })

  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    setPoint({
      x: ((event.clientX - bounds.left) / bounds.width) * 100,
      y: ((event.clientY - bounds.top) / bounds.height) * 100,
    })
  }

  return (
    <div
      className="spotlight-card"
      onPointerMove={move}
      style={{ background: `radial-gradient(circle at ${point.x}% ${point.y}%, #548a82, #213b43 48%)` }}
    >
      <span>MOVE YOUR CURSOR</span>
      <strong>Light follows<br />the details.</strong>
      <small>Interactive spotlight</small>
    </div>
  )
}

function CardStackDemo() {
  const cards = ['Notes for later', 'A bright idea', 'Things to make']
  const [top, setTop] = useState(0)

  return (
    <div className="card-stack-demo">
      <div className="stack-cards" aria-live="polite">
        {cards.map((text, index) => {
          const offset = (index - top + cards.length) % cards.length
          return (
            <div className={`stack-card stack-card--${offset}`} key={text}>
              <span>0{index + 1} / 03</span>
              <strong>{text}</strong>
            </div>
          )
        })}
      </div>
      <button className="demo-button" onClick={() => setTop((value) => (value + 1) % cards.length)} type="button">
        Shuffle stack
      </button>
    </div>
  )
}

function CardsDemo() {
  return (
    <div className="mini-cards">
      <article><span>01</span><strong>Discover</strong><small>Explore new ideas</small></article>
      <article><span>02</span><strong>Create</strong><small>Make it your own</small></article>
      <article><span>03</span><strong>Share</strong><small>Bring others along</small></article>
    </div>
  )
}

function CascadingDropdownDemo() {
  const locations = {
    Asia: ['Tokyo', 'Seoul', 'Singapore'],
    Europe: ['Lisbon', 'Oslo', 'Prague'],
    Americas: ['Lima', 'Montreal', 'New York'],
  }
  const [region, setRegion] = useState<keyof typeof locations>('Asia')

  return (
    <div className="cascading-fields">
      <label>Region
        <select onChange={(event) => setRegion(event.target.value as keyof typeof locations)} value={region}>
          {Object.keys(locations).map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <span aria-hidden="true">→</span>
      <label>City
        <select key={region}>
          {locations[region].map((city) => <option key={city}>{city}</option>)}
        </select>
      </label>
    </div>
  )
}

function CenterButtonDivDemo() {
  return (
    <div className="centering-stage">
      <button className="demo-button demo-button--primary" type="button">Centered button</button>
    </div>
  )
}

function CenterImagesDemo() {
  return (
    <div className="centering-stage">
      <div className="centered-image-art" role="img" aria-label="Centered abstract landscape">
        <span />
      </div>
    </div>
  )
}

function CenterTablesDemo() {
  return (
    <div className="centering-stage">
      <table className="centered-table">
        <thead><tr><th>Plan</th><th>Price</th></tr></thead>
        <tbody><tr><td>Starter</td><td>$12</td></tr><tr><td>Studio</td><td>$24</td></tr></tbody>
      </table>
    </div>
  )
}

function CenterVerticallyDemo() {
  return (
    <div className="centering-stage centering-stage--dark">
      <div className="centered-copy"><span>VERTICAL ALIGNMENT</span><strong>Centered<br />vertically.</strong></div>
    </div>
  )
}

function CenterWebsiteDemo() {
  return (
    <div className="center-website">
      <header><strong>STUDIO</strong><span>Work&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></header>
      <section><small>INDEPENDENT DESIGN PRACTICE</small><h3>Make good<br />things happen.</h3><button type="button">See selected work ↗</button></section>
    </div>
  )
}

function CenteredMenuLinkDemo() {
  return (
    <nav aria-label="Centered links" className="centered-menu-link">
      <a href="#component-grid">Home</a><a href="#component-grid">Work</a><a href="#component-grid">About</a>
    </nav>
  )
}

function ChangeBackgroundColorDemo() {
  const [color, setColor] = useState('#e8f4ef')

  return (
    <div className="color-change-demo" style={{ backgroundColor: color }}>
      <strong>Choose a mood</strong>
      <select aria-label="Background color" onChange={(event) => setColor(event.target.value)} value={color}>
        <option value="#e8f4ef">Mint</option>
        <option value="#edf0fa">Lavender</option>
        <option value="#fff1df">Peach</option>
        <option value="#e8f1f8">Sky</option>
      </select>
      <span>Background updates instantly</span>
    </div>
  )
}

function ChangeBackgroundOnScrollDemo() {
  const colors = ['#eaf5f0', '#edf0fa', '#fff1df', '#e7f2f5']
  const [index, setIndex] = useState(0)

  return (
    <div
      className="scroll-color-demo"
      onScroll={(event) => setIndex(Math.min(colors.length - 1, Math.floor(event.currentTarget.scrollTop / 42)))}
      style={{ backgroundColor: colors[index] }}
    >
      {colors.map((color, item) => <div key={color}>Scroll section 0{item + 1}</div>)}
    </div>
  )
}

function ActiveMenuOnScrollDemo() {
  const [active, setActive] = useState(0)
  const sections = ['Overview', 'Details', 'Reviews']

  return (
    <div className="active-scroll-demo">
      <nav aria-label="Scrollable sections">
        {sections.map((section, index) => (
          <button className={active === index ? 'is-selected' : ''} key={section} onClick={() => setActive(index)} type="button">{section}</button>
        ))}
      </nav>
      <div className="active-scroll-content" onScroll={(event) => setActive(Math.min(2, Math.floor(event.currentTarget.scrollTop / 60)))}>
        {sections.map((section, index) => <section key={section}><span>0{index + 1}</span><strong>{section}</strong><p>Scroll here to update the active menu item.</p></section>)}
      </div>
    </div>
  )
}

function CharacterCounterDemo() {
  const [text, setText] = useState('')
  const limit = 80

  return (
    <label className="character-field">
      <span>Short description</span>
      <textarea maxLength={limit} onChange={(event) => setText(event.target.value)} placeholder="Write something thoughtful..." value={text} />
      <small>{text.length} / {limit}</small>
    </label>
  )
}

function ChatMessageDemo() {
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState('Hey there! What are you working on?')

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (message.trim()) {
      setSent(message.trim())
      setMessage('')
    }
  }

  return (
    <div className="chat-demo">
      <div className="chat-message"><span>AM</span><p>{sent}</p></div>
      <form onSubmit={send}><input aria-label="Message" onChange={(event) => setMessage(event.target.value)} placeholder="Write a reply..." value={message} /><button aria-label="Send message" type="submit">↑</button></form>
    </div>
  )
}

function CheckCheckboxDemo() {
  const [checked, setChecked] = useState(false)
  return <label className="check-line"><input checked={checked} onChange={(event) => setChecked(event.target.checked)} type="checkbox" /><span>Remember this preference</span><small>{checked ? 'Saved' : 'Not selected'}</small></label>
}

function IsNumericDemo() {
  const [value, setValue] = useState('42')
  const numeric = value.trim() !== '' && Number.isFinite(Number(value))
  return (
    <div className="numeric-demo">
      <input aria-label="Value to validate" onChange={(event) => setValue(event.target.value)} placeholder="Try 42 or hello" value={value} />
      <span className={numeric ? 'validation-state is-valid' : 'validation-state'}>{numeric ? '✓ Numeric value' : '× Not numeric'}</span>
    </div>
  )
}

function CheckoutFormDemo() {
  const [complete, setComplete] = useState(false)
  return (
    <form className="checkout-demo" onSubmit={(event) => { event.preventDefault(); setComplete(true) }}>
      <strong>Shipping details</strong>
      <input aria-label="Full name" placeholder="Full name" required />
      <input aria-label="Email" placeholder="Email address" required type="email" />
      <button className="demo-button demo-button--primary" type="submit">{complete ? 'Details saved ✓' : 'Continue to payment'}</button>
    </form>
  )
}

function CircleMenuDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className={`circle-menu ${open ? 'circle-menu--open' : ''}`}>
      <span className="circle-menu-item circle-menu-item--one">Home</span>
      <span className="circle-menu-item circle-menu-item--two">Work</span>
      <span className="circle-menu-item circle-menu-item--three">Info</span>
      <button aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)} type="button">{open ? '×' : '+'}</button>
    </div>
  )
}

function CirclesDotsDemo() {
  return (
    <div className="circles-dots" aria-label="Decorative circles and dots">
      {Array.from({ length: 25 }, (_, index) => <span key={index} />)}
    </div>
  )
}

function ClassListDemo() {
  const [classes, setClasses] = useState(['rounded', 'shadow'])
  const options = ['rounded', 'shadow', 'outlined']
  function toggle(value: string) {
    setClasses((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value])
  }

  return (
    <div className="class-list-demo">
      <div className={`class-list-preview ${classes.join(' ')}`}>classList.toggle()</div>
      <div className="button-row">{options.map((option) => <button aria-pressed={classes.includes(option)} className="ratio-option" key={option} onClick={() => toggle(option)} type="button">{option}</button>)}</div>
    </div>
  )
}

function ClearInputDemo() {
  const [value, setValue] = useState('A clearable input')
  return (
    <label className="clear-input">
      <input aria-label="Clearable input" onChange={(event) => setValue(event.target.value)} value={value} />
      {value && <button aria-label="Clear input" onClick={() => setValue('')} type="button">×</button>}
    </label>
  )
}

function ClearfixDemo() {
  return (
    <div className="clearfix-demo">
      <div className="clearfix-float">FLOAT</div>
      <p>A clearfix contains floated content so the surrounding container keeps its height.</p>
      <div className="clearfix-after">Following content stays below.</div>
    </div>
  )
}

function ClickDropdownDemo() {
  const [open, setOpen] = useState(false)
  const [choice, setChoice] = useState('Choose an action')
  return (
    <div className="click-dropdown">
      <button aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">{choice}<span aria-hidden="true">⌄</span></button>
      {open && <div className="click-dropdown-menu">{['Edit details', 'Duplicate item', 'Archive'].map((item) => <button key={item} onClick={() => { setChoice(item); setOpen(false) }} type="button">{item}</button>)}</div>}
    </div>
  )
}

function ClosableListItemsDemo() {
  const [items, setItems] = useState(['Design', 'Research', 'Prototyping'])
  return (
    <div className="closable-items">
      {items.length ? items.map((item) => <span key={item}>{item}<button aria-label={`Remove ${item}`} onClick={() => setItems((current) => current.filter((entry) => entry !== item))} type="button">×</button></span>) : <button className="demo-button" onClick={() => setItems(['Design', 'Research', 'Prototyping'])} type="button">Restore items</button>}
    </div>
  )
}

function CloseDemo() {
  const [open, setOpen] = useState(true)
  return open ? (
    <div className="close-demo"><div><strong>All caught up</strong><span>Nothing new to review.</span></div><button aria-label="Close notice" onClick={() => setOpen(false)} type="button">×</button></div>
  ) : <button className="demo-button" onClick={() => setOpen(true)} type="button">Reopen notice</button>
}

function CollapsedSidebarDemo() {
  const [expanded, setExpanded] = useState(true)
  return (
    <div className={`sidebar-demo ${expanded ? '' : 'sidebar-demo--collapsed'}`}>
      <button aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'} onClick={() => setExpanded((value) => !value)} type="button">{expanded ? '‹' : '›'}</button>
      {['⌂|Home', '◇|Projects', '⚙|Settings'].map((item) => <span key={item}><i>{item.split('|')[0]}</i>{expanded && item.split('|')[1]}</span>)}
    </div>
  )
}

function CollapsedSidepanelDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div className={`sidepanel-demo ${open ? '' : 'sidepanel-demo--collapsed'}`}>
      <div className="sidepanel-content"><strong>Details panel</strong><p>Useful context sits alongside your main content.</p></div>
      <button aria-label={open ? 'Collapse side panel' : 'Expand side panel'} onClick={() => setOpen((value) => !value)} type="button">{open ? '→' : '←'}</button>
    </div>
  )
}

function CollapsibleDemo() {
  return (
    <details className="collapsible-demo">
      <summary>Show project details <span aria-hidden="true">+</span></summary>
      <p>Project status: in progress. The summary remains keyboard accessible.</p>
    </details>
  )
}

function ColorPickerDemo() {
  const [color, setColor] = useState('#64afb9')
  return (
    <label className="color-picker-demo">
      <input aria-label="Choose a color" onChange={(event) => setColor(event.target.value)} type="color" value={color} />
      <span><strong>{color.toUpperCase()}</strong><small>Pick an accent color</small></span>
      <i style={{ backgroundColor: color }} />
    </label>
  )
}

function ColorfulTextDemo() {
  return <div className="colorful-text">Color<br />your world<span>.</span></div>
}

function ColumnCardsDemo() {
  return (
    <div className="column-cards">
      {[
        ['01', 'Plan', 'Start with a clear direction.'],
        ['02', 'Make', 'Turn a good idea into a thing.'],
        ['03', 'Grow', 'Learn from what happens next.'],
      ].map(([number, title, copy]) => <article key={number}><span>{number}</span><strong>{title}</strong><p>{copy}</p></article>)}
    </div>
  )
}

function ComingSoonDemo() {
  return (
    <div className="coming-soon-demo">
      <span>ON THE WAY</span>
      <strong>Something<br /><em>good</em> is coming.</strong>
      <div><i /><i /><i /><i /></div>
      <small>Stay curious.</small>
    </div>
  )
}

function CompareDemo() {
  const [amount, setAmount] = useState(55)
  return (
    <div className="compare-demo">
      <div className="compare-after"><span>AFTER</span></div>
      <div className="compare-before" style={{ clipPath: `inset(0 ${100 - amount}% 0 0)` }}><span>BEFORE</span></div>
      <div className="compare-divider" style={{ left: `${amount}%` }} />
      <input aria-label="Compare before and after" max="90" min="10" onChange={(event) => setAmount(Number(event.target.value))} type="range" value={amount} />
    </div>
  )
}

function ComparisonTableDemo() {
  return (
    <div className="comparison-table-wrap">
      <table className="comparison-table">
        <thead><tr><th>Feature</th><th>Basic</th><th>Plus</th></tr></thead>
        <tbody>
          <tr><td>Projects</td><td>3</td><td>Unlimited</td></tr>
          <tr><td>Support</td><td>Community</td><td>Priority</td></tr>
          <tr><td>Analytics</td><td>—</td><td>✓</td></tr>
        </tbody>
      </table>
    </div>
  )
}

function ContactChipsDemo() {
  const [chips, setChips] = useState(['maya@studio.co', 'noah@studio.co'])
  const [value, setValue] = useState('')
  function add(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && value.trim()) {
      event.preventDefault()
      setChips((current) => current.includes(value.trim()) ? current : [...current, value.trim()])
      setValue('')
    }
  }

  return (
    <div className="contact-chips">
      {chips.map((chip) => <span key={chip}>{chip}<button aria-label={`Remove ${chip}`} onClick={() => setChips((current) => current.filter((item) => item !== chip))} type="button">×</button></span>)}
      <input aria-label="Add contact" onChange={(event) => setValue(event.target.value)} onKeyDown={add} placeholder="Add email + Enter" value={value} />
    </div>
  )
}

function ContactFormDemo() {
  const [sent, setSent] = useState(false)
  return (
    <form className="contact-form-demo" onSubmit={(event) => { event.preventDefault(); setSent(true) }}>
      <div><input aria-label="Your name" placeholder="Your name" required /><input aria-label="Email address" placeholder="Email address" required type="email" /></div>
      <textarea aria-label="Your message" placeholder="Tell us a little about it..." required />
      <button className="demo-button demo-button--primary" type="submit">{sent ? 'Message sent ✓' : 'Send a message →'}</button>
    </form>
  )
}

function ContactSectionDemo() {
  return (
    <section className="contact-section-demo">
      <span>HAVE A PROJECT IN MIND?</span>
      <strong>Let’s make<br />something matter.</strong>
      <a href="mailto:hello@example.com">hello@example.com <i aria-hidden="true">↗</i></a>
    </section>
  )
}

function ContainerCoverDemo() {
  return (
    <div className="container-cover-demo">
      <div className="container-cover-art" />
      <div><span>STORIES FROM THE COAST</span><strong>Find your<br />own horizon.</strong><button type="button">Read the story →</button></div>
    </div>
  )
}

function ContainerScrollAnimationDemo() {
  return (
    <div className="scroll-animation-demo">
      <span>SCROLL TO EXPLORE</span>
      <div className="scroll-animation-viewport">
        {['First thought', 'A new direction', 'The next chapter'].map((item, index) => <article key={item} style={{ animationDelay: `${index * 150}ms` }}><small>0{index + 1}</small><strong>{item}</strong></article>)}
      </div>
    </div>
  )
}

function ContenteditableBorderDemo() {
  const [focused, setFocused] = useState(false)
  return (
    <div
      aria-label="Editable note"
      aria-multiline="true"
      className={`editable-demo ${focused ? 'editable-demo--focused' : ''}`}
      contentEditable
      onBlur={() => setFocused(false)}
      onFocus={() => setFocused(true)}
      role="textbox"
      suppressContentEditableWarning
    >
      Click here and edit this note...
    </div>
  )
}

function ClipboardDemo({ variant }: { variant: 'text' | 'copy' }) {
  const [status, setStatus] = useState('')
  const text = variant === 'text' ? 'A thoughtful detail makes all the difference.' : 'npm run build'

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied to clipboard!')
    } catch (error) {
      console.error('Clipboard copy failed:', error)
      setStatus('Clipboard unavailable. Select and copy the text instead.')
    }
  }

  return (
    <div className="clipboard-demo">
      <code>{text}</code>
      <button className="demo-button" onClick={copy} type="button">{status.startsWith('Copied') ? 'Copied ✓' : variant === 'text' ? 'Copy text' : 'Copy command'}</button>
      <small aria-live="polite">{status}</small>
    </div>
  )
}

function CountdownTimerDemo() {
  const [seconds, setSeconds] = useState(59)

  useEffect(() => {
    if (seconds === 0) return
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [seconds])

  return (
    <div className="countdown-demo">
      <span>OFFER ENDS IN</span>
      <strong><i>00</i><b>:</b><i>{String(Math.floor(seconds / 60)).padStart(2, '0')}</i><b>:</b><i>{String(seconds % 60).padStart(2, '0')}</i></strong>
      <button onClick={() => setSeconds(59)} type="button">Restart timer</button>
    </div>
  )
}

function CouponDemo() {
  const [applied, setApplied] = useState(false)
  return (
    <div className={`coupon-demo ${applied ? 'coupon-demo--applied' : ''}`}>
      <div><span>WELCOME OFFER</span><strong>TAKE 15% OFF</strong><small>Use code on your first order</small></div>
      <button onClick={() => setApplied((value) => !value)} type="button">{applied ? 'Applied ✓' : 'Apply code'}</button>
    </div>
  )
}

function ZoomImageDemo() {
  const [zoom, setZoom] = useState(1)
  return (
    <div className="zoom-image-demo">
      <div className="zoom-art" style={{ transform: `scale(${zoom})` }}>
        <span /><i /><b />
      </div>
      <label>Zoom <input aria-label="Zoom image" max="1.8" min="1" onChange={(event) => setZoom(Number(event.target.value))} step=".1" type="range" value={zoom} /></label>
    </div>
  )
}

function CrudDemo() {
  const [items, setItems] = useState(['Sketch homepage', 'Review colors'])
  const [value, setValue] = useState('')
  const [editing, setEditing] = useState<string | null>(null)

  return (
    <div className="crud-demo">
      <form onSubmit={(event) => { event.preventDefault(); if (value.trim()) { setItems((current) => [...current, value.trim()]); setValue('') } }}>
        <input aria-label="New task" onChange={(event) => setValue(event.target.value)} placeholder="Add a task..." value={value} />
        <button aria-label="Add task" type="submit">+</button>
      </form>
      {items.map((item) => (
        <div className="crud-item" key={item}>
          {editing === item ? (
            <input
              aria-label={`Edit ${item}`}
              autoFocus
              defaultValue={item}
              onBlur={(event) => {
                const updated = event.currentTarget.value.trim()
                if (updated) setItems((current) => current.map((task) => task === item ? updated : task))
                setEditing(null)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') event.currentTarget.blur()
                if (event.key === 'Escape') setEditing(null)
              }}
            />
          ) : (
            <span>{item}</span>
          )}
          <div className="crud-item-actions">
            <button aria-label={`Edit ${item}`} onClick={() => setEditing(item)} type="button">✎</button>
            <button aria-label={`Delete ${item}`} onClick={() => setItems((current) => current.filter((task) => task !== item))} type="button">×</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function CursorDemo() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    setPoint({ x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 })
  }
  return <div className="cursor-demo" onPointerMove={move}><span style={{ left: `${point.x}%`, top: `${point.y}%` }} /><strong>Move<br />inside</strong></div>
}

function CurtainMenuDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className={`curtain-demo ${open ? 'curtain-demo--open' : ''}`}>
      <button aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">{open ? 'Close menu ×' : 'Open menu +'}</button>
      <nav aria-label="Curtain menu">{['Home', 'Projects', 'Studio', 'Contact'].map((item) => <a href="#component-grid" key={item}>{item}</a>)}</nav>
    </div>
  )
}

function CustomCheckboxDemo() {
  const [checked, setChecked] = useState(true)
  return <label className="custom-check"><input checked={checked} onChange={(event) => setChecked(event.target.checked)} type="checkbox" /><span aria-hidden="true">{checked ? '✓' : ''}</span><b>Subscribe to updates</b></label>
}

function CustomFileUploadDemo() {
  const [filename, setFilename] = useState('')
  return (
    <label className="file-upload-demo">
      <input accept="image/*" onChange={(event) => setFilename(event.target.files?.[0]?.name ?? '')} type="file" />
      <span aria-hidden="true">↑</span><strong>{filename || 'Choose an image'}</strong><small>PNG or JPG · select a file to preview its name</small>
    </label>
  )
}

function CustomRadioDemo() {
  const [selected, setSelected] = useState('Monthly')
  return (
    <fieldset className="custom-radio-demo">
      <legend>Billing frequency</legend>
      {['Monthly', 'Yearly'].map((option) => <label key={option}><input checked={selected === option} name="billing-frequency" onChange={() => setSelected(option)} type="radio" value={option} /><span aria-hidden="true" />{option}<small>{option === 'Yearly' ? 'Save 20%' : 'Flexible'}</small></label>)}
    </fieldset>
  )
}

function CustomScrollbarDemo() {
  return (
    <div className="custom-scroll-demo">
      {['A little inspiration', 'A fresh perspective', 'A place to begin', 'A reason to keep going', 'A moment to pause'].map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}
    </div>
  )
}

function CustomSelectDemo() {
  const [value, setValue] = useState('Teal')
  return (
    <label className="custom-select-demo">
      <span>Accent palette</span>
      <select onChange={(event) => setValue(event.target.value)} value={value}>
        <option>Teal</option><option>Ocean</option><option>Meadow</option><option>Sunset</option>
      </select>
      <small>Selected: {value}</small>
    </label>
  )
}

function CutoutTextDemo() {
  return <div className="cutout-text-demo"><span>DESIGN</span><strong>MAKE<br />AN<br />IMPACT</strong></div>
}

function DashboardDemo() {
  const [template, setTemplate] = useState<'Admin' | 'Backend'>('Admin')

  return (
    <div className="dashboard-demo">
      <div className="dashboard-switch">
        {(['Admin', 'Backend'] as const).map((option) => (
          <button
            aria-pressed={template === option}
            className={template === option ? 'is-selected' : ''}
            key={option}
            onClick={() => setTemplate(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
      <div className="dashboard-layout">
        <aside><strong>{template === 'Admin' ? 'PANEL' : 'API / CORE'}</strong><span>Overview</span><span>Analytics</span><span>Settings</span></aside>
        <div className="dashboard-content">
          <div className="dashboard-heading"><div><small>{template} template</small><strong>Good morning, Alex</strong></div><i>AM</i></div>
          <div className="dashboard-stats"><span><small>Visitors</small><b>8,492</b></span><span><small>Revenue</small><b>$12.8k</b></span></div>
          <div className="dashboard-chart" aria-label="Weekly activity chart"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
      </div>
    </div>
  )
}

function DatatableDemo() {
  const [query, setQuery] = useState('')
  const [descending, setDescending] = useState(false)
  const rows = [
    { name: 'Maya Chen', email: 'maya@studio.co', status: 'Active' },
    { name: 'Noah Williams', email: 'noah@studio.co', status: 'Pending' },
    { name: 'Sofia Alvarez', email: 'sofia@studio.co', status: 'Active' },
  ]
  const visibleRows = rows
    .filter((row) => `${row.name} ${row.email} ${row.status}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name) * (descending ? -1 : 1))

  return (
    <div className="datatable-demo">
      <input aria-label="Filter table" onChange={(event) => setQuery(event.target.value)} placeholder="Filter people..." value={query} />
      <div className="datatable-scroll">
        <table>
          <thead><tr><th><button onClick={() => setDescending((value) => !value)} type="button">Name {descending ? '↓' : '↑'}</button></th><th>Email</th><th>Status</th></tr></thead>
          <tbody>{visibleRows.map((row) => <tr key={row.email}><td>{row.name}</td><td>{row.email}</td><td><span className={row.status === 'Active' ? 'table-status' : 'table-status table-status--pending'}>{row.status}</span></td></tr>)}</tbody>
        </table>
        {!visibleRows.length && <p>No matching rows.</p>}
      </div>
    </div>
  )
}

function DatepickerDemo() {
  const [date, setDate] = useState('2026-11-30T10:30')
  return (
    <div className="datepicker-demo">
      <label htmlFor="appointment-date">Appointment date</label>
      <input id="appointment-date" onChange={(event) => setDate(event.target.value)} type="datetime-local" value={date} />
      <output>{date ? `Selected: ${new Date(date).toLocaleString()}` : 'Choose a date'}</output>
    </div>
  )
}

function DeleteModalDemo() {
  const [open, setOpen] = useState(false)
  const [deleted, setDeleted] = useState(false)

  return (
    <div className="delete-modal-demo">
      {deleted ? (
        <div className="deleted-record"><span>Project brief deleted.</span><button onClick={() => setDeleted(false)} type="button">Undo</button></div>
      ) : (
        <div className="delete-record"><span><strong>Project brief</strong><small>Last edited just now</small></span><button onClick={() => setOpen(true)} type="button">Delete</button></div>
      )}
      {open && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
          <section aria-labelledby="delete-title" aria-modal="true" className="delete-dialog" role="dialog">
            <span className="delete-icon" aria-hidden="true">!</span>
            <h3 id="delete-title">Delete this project?</h3>
            <p>This action removes the project brief from your workspace.</p>
            <div><button onClick={() => setOpen(false)} type="button">Cancel</button><button className="confirm-delete" onClick={() => { setDeleted(true); setOpen(false) }} type="button">Delete project</button></div>
          </section>
        </div>
      )}
    </div>
  )
}

function DetectCapsLockDemo() {
  const [capsLock, setCapsLock] = useState(false)
  return (
    <div className="capslock-demo">
      <label htmlFor="capslock-password">Password</label>
      <input id="capslock-password" onKeyDown={(event) => setCapsLock(event.getModifierState('CapsLock'))} onKeyUp={(event) => setCapsLock(event.getModifierState('CapsLock'))} placeholder="Type here..." type="password" />
      <span aria-live="polite">{capsLock ? '⇧ Caps Lock is on' : 'Caps Lock is off'}</span>
    </div>
  )
}

function DetectBrowserDemo() {
  const [browser, setBrowser] = useState('Detecting browser…')

  useEffect(() => {
    const userAgent = navigator.userAgent
    const detected = userAgent.includes('Edg/') ? 'Microsoft Edge'
      : userAgent.includes('Firefox/') ? 'Mozilla Firefox'
        : userAgent.includes('Chrome/') ? 'Google Chrome'
          : userAgent.includes('Safari/') ? 'Safari'
            : 'Other browser'
    setBrowser(detected)
  }, [])

  return (
    <div className="browser-detect">
      <span aria-hidden="true">◉</span>
      <small>YOUR CURRENT BROWSER</small>
      <strong>{browser}</strong>
      <p>Detection uses the browser user-agent string.</p>
    </div>
  )
}

function DeviceLookDemo() {
  const [device, setDevice] = useState<'phone' | 'tablet' | 'desktop'>('phone')
  return (
    <div className="device-look-demo">
      <div className="device-options">
        {(['phone', 'tablet', 'desktop'] as const).map((option) => <button aria-pressed={device === option} className={device === option ? 'is-selected' : ''} key={option} onClick={() => setDevice(option)} type="button">{option}</button>)}
      </div>
      <div className={`device-frame device-frame--${device}`}>
        <div className="device-screen"><span>FORM</span><strong>Designed<br />for every<br />screen.</strong><i /><i /></div>
      </div>
    </div>
  )
}

function DirectionAwareHoverDemo() {
  const [direction, setDirection] = useState('top')
  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const distances = [
      { side: 'top', distance: y },
      { side: 'right', distance: bounds.width - x },
      { side: 'bottom', distance: bounds.height - y },
      { side: 'left', distance: x },
    ]
    setDirection(distances.sort((a, b) => a.distance - b.distance)[0].side)
  }
  return (
    <div className={`direction-aware direction-aware--${direction}`} onPointerMove={move}>
      <span className="direction-overlay">ENTERING FROM {direction.toUpperCase()}</span>
      <strong>Move across<br />an edge</strong>
    </div>
  )
}

function DisableRightClickDemo() {
  const [message, setMessage] = useState('Try right-clicking inside this preview.')
  return (
    <div className="right-click-demo" onContextMenu={(event) => { event.preventDefault(); setMessage('Context menu disabled in this preview.') }}>
      <span aria-hidden="true">⋯</span>
      <strong>Right-click area</strong>
      <small>{message}</small>
    </div>
  )
}

function DisplayElementHoverDemo() {
  return (
    <div className="display-hover-demo">
      <div className="display-hover-art"><span>HOVER ME</span><div><strong>Hidden details</strong><small>Additional context appears here.</small></div></div>
    </div>
  )
}

function DividerDemo() {
  return (
    <div className="divider-demo">
      <div><span>Section label</span></div>
      <div className="divider-demo--vertical"><span>OR</span></div>
      <div><i /><span>Decorative divider</span><i /></div>
    </div>
  )
}

function DownloadFileDemo() {
  function download(filename: string, contents: string, type: string) {
    const url = URL.createObjectURL(new Blob([contents], { type }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = filename
    anchor.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="download-buttons">
      <button onClick={() => download('report.csv', 'name,status\\nMaya,active\\nNoah,pending', 'text/csv')} type="button"><span>↓</span><b>Download report</b><small>CSV · 2 rows</small></button>
      <button onClick={() => download('welcome.txt', 'Thanks for exploring the UI playground!', 'text/plain')} type="button"><span>↓</span><b>Download notes</b><small>TXT · 1 KB</small></button>
    </div>
  )
}

function DownloadLinkDemo() {
  const file = encodeURIComponent('Your download is ready. Thanks for visiting!')
  return (
    <div className="download-link-demo">
      <span aria-hidden="true">⇩</span>
      <strong>Your guide is ready</strong>
      <p>A tiny downloadable text file, with no external service.</p>
      <a download="studio-guide.txt" href={`data:text/plain;charset=utf-8,${file}`}>Download the guide <i aria-hidden="true">↗</i></a>
    </div>
  )
}

function DraggableHtmlDemo() {
  const [dropped, setDropped] = useState(false)
  return (
    <div className="drag-demo">
      <div className="drag-source" draggable onDragStart={(event) => event.dataTransfer.setData('text/plain', 'card')}>Drag this card <span aria-hidden="true">⠿</span></div>
      <div className={`drag-target ${dropped ? 'drag-target--active' : ''}`} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); setDropped(true) }}>
        {dropped ? 'Card dropped here ✓' : 'Drop it here'}
      </div>
      {dropped && <button className="demo-button" onClick={() => setDropped(false)} type="button">Reset</button>}
    </div>
  )
}

function DropdownSidenavDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="dropdown-sidenav">
      <span className="sidenav-title">WORKSPACE</span>
      <button onClick={() => setOpen((value) => !value)} type="button"><i>▣</i> Projects <b>{open ? '⌄' : '›'}</b></button>
      {open && <div><a href="#component-grid">All projects</a><a href="#component-grid">In progress</a><a href="#component-grid">Archived</a></div>}
      <button type="button"><i>◈</i> Team <b>›</b></button>
    </div>
  )
}

function DropdownTopnavDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className="dropdown-topnav">
      <strong>ACME / STUDIO</strong>
      <button aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">Menu <span aria-hidden="true">⌄</span></button>
      {open && <div className="topnav-menu"><a href="#component-grid">Account settings</a><a href="#component-grid">Preferences</a><button onClick={() => setOpen(false)} type="button">Close menu</button></div>}
    </div>
  )
}

function DropmorphismDemo() {
  const [pressed, setPressed] = useState(false)
  return (
    <div className="dropmorphism-demo">
      <button aria-pressed={pressed} className={pressed ? 'dropmorphism-button is-pressed' : 'dropmorphism-button'} onClick={() => setPressed((value) => !value)} type="button">
        <span aria-hidden="true">✦</span><strong>{pressed ? 'Pressed softly' : 'Soft interface'}</strong><small>Click to change the depth</small>
      </button>
    </div>
  )
}

function DropupDemo() {
  const [open, setOpen] = useState(false)
  const [choice, setChoice] = useState('Choose an option')
  return (
    <div className="dropup-demo">
      {open && <div className="dropup-menu">{['Duplicate', 'Move to folder', 'Archive'].map((item) => <button key={item} onClick={() => { setChoice(item); setOpen(false) }} type="button">{item}</button>)}</div>}
      <button aria-expanded={open} className="dropup-trigger" onClick={() => setOpen((value) => !value)} type="button">{choice}<span aria-hidden="true">⌃</span></button>
    </div>
  )
}

function EmailerDemo() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <form className="emailer-demo" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
      <span>THE WEEKLY EDIT</span>
      <strong>A little inspiration,<br />delivered thoughtfully.</strong>
      {submitted ? (
        <p aria-live="polite">You’re on the list. See you in your inbox!</p>
      ) : (
        <div><input aria-label="Email for newsletter" placeholder="Email address" required type="email" /><button aria-label="Subscribe" type="submit">→</button></div>
      )}
      <small>No spam. Unsubscribe any time.</small>
    </form>
  )
}

function EmptyInputValidationDemo() {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const empty = submitted && value.trim() === ''

  return (
    <form className="empty-validation-demo" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
      <label htmlFor="required-note">Project name</label>
      <input aria-invalid={empty} className={empty ? 'has-error' : ''} id="required-note" onChange={(event) => setValue(event.target.value)} placeholder="Enter a project name" value={value} />
      {empty && <small role="alert">This field is required.</small>}
      <button className="demo-button demo-button--primary" type="submit">Continue</button>
    </form>
  )
}

function EqualHeightDemo() {
  return (
    <div className="equal-height-grid">
      <article><span>01</span><strong>Short note</strong></article>
      <article><span>02</span><strong>A note with a little more context to show equal card heights.</strong></article>
      <article><span>03</span><strong>Another card</strong></article>
    </div>
  )
}

function EqualWidthNavDemo() {
  const [active, setActive] = useState('Overview')
  const items = ['Overview', 'Projects', 'Team']
  return (
    <nav aria-label="Equal width links" className="equal-width-nav">
      {items.map((item) => <button aria-current={active === item ? 'page' : undefined} className={active === item ? 'is-selected' : ''} key={item} onClick={() => setActive(item)} type="button">{item}</button>)}
    </nav>
  )
}

function EvervaultCardDemo() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  const [revealed, setRevealed] = useState(false)

  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    setPoint({ x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 })
  }

  return (
    <div
      className={`evervault-card ${revealed ? 'evervault-card--revealed' : ''}`}
      onPointerEnter={() => setRevealed(true)}
      onPointerLeave={() => setRevealed(false)}
      onPointerMove={move}
      style={{ background: `radial-gradient(circle at ${point.x}% ${point.y}%, #254f48, #101c20 55%)` }}
    >
      <div className="evervault-noise" aria-hidden="true" />
      <span>{revealed ? 'ACCESS GRANTED' : 'ENCRYPTED ACCESS'}</span>
      <strong>{revealed ? 'Your data, protected.' : 'Hover to reveal'}</strong>
      <div className="evervault-code" aria-hidden="true">{revealed ? '••••••••••••' : '0x 7F 2A 91 C4'}</div>
    </div>
  )
}

function ExampleWebsiteDemo() {
  return (
    <div className="example-website">
      <nav><strong>FIELDWORK</strong><span>Journal&nbsp;&nbsp; About&nbsp;&nbsp; Shop</span></nav>
      <section><small>OBJECTS FOR SLOWER DAYS</small><strong>Find your<br />everyday ritual.</strong><a href="#component-grid">Explore the collection ↗</a></section>
      <footer><span>MADE WITH INTENTION</span><span>01 — 04</span></footer>
    </div>
  )
}

function ExpandableCardsDemo() {
  const [expanded, setExpanded] = useState(0)
  const cards = [
    { title: 'Thoughtful forms', text: 'Shape a clearer experience with useful details and a little breathing room.' },
    { title: 'Quiet colors', text: 'A restrained palette helps content feel calm and easy to explore.' },
    { title: 'Useful motion', text: 'Use motion to guide attention, not compete with the message.' },
  ]

  return (
    <div className="expandable-cards">
      {cards.map((card, index) => (
        <button aria-expanded={expanded === index} className={expanded === index ? 'is-expanded' : ''} key={card.title} onClick={() => setExpanded(index)} type="button">
          <span>0{index + 1}</span><strong>{card.title}</strong>
          {expanded === index && <small>{card.text}</small>}
          <i aria-hidden="true">{expanded === index ? '−' : '+'}</i>
        </button>
      ))}
    </div>
  )
}

function ExpandingGridDemo() {
  const [expanded, setExpanded] = useState<number | null>(null)
  return (
    <div className="expanding-grid">
      {['Shape', 'Color', 'Light', 'Space'].map((item, index) => (
        <button aria-expanded={expanded === index} className={`expanding-tile expanding-tile--${index + 1} ${expanded === index ? 'is-expanded' : ''}`} key={item} onClick={() => setExpanded(expanded === index ? null : index)} type="button">
          <span>0{index + 1}</span><strong>{item}</strong>
          {expanded === index && <small>Click again to close this panel.</small>}
        </button>
      ))}
    </div>
  )
}

function AdditionalComponents() {
  return (
    <>
      <DemoCard title="Calc" description="A quick calculation readout."><CalcDemo /></DemoCard>
      <DemoCard title="Calculator" description="A compact calculator for basic arithmetic."><CalculatorDemo /></DemoCard>
      <DemoCard title="Calendar" description="A native, accessible date picker."><CalendarDemo /></DemoCard>
      <DemoCard title="Callout" description="A highlighted note with a dismiss affordance."><CalloutDemo /></DemoCard>
      <DemoCard title="Canvas Reveal Effect" description="Hover to reveal a luminous canvas treatment."><CanvasRevealEffectDemo /></DemoCard>
      <DemoCard title="Car running" description="Start and stop a tiny animated car."><CarRunningDemo /></DemoCard>
      <DemoCard title="Card Hover Effect" description="A card that lifts and reveals detail on hover."><CardHoverEffectDemo /></DemoCard>
      <DemoCard title="Card Spotlight" description="The spotlight follows your pointer."><CardSpotlightDemo /></DemoCard>
      <DemoCard title="Card Stack" description="Cycle through a small stack of layered cards."><CardStackDemo /></DemoCard>
      <DemoCard title="Cards" description="A set of simple feature cards."><CardsDemo /></DemoCard>
      <DemoCard title="Cascading dropdown" description="Changing the region updates the city choices."><CascadingDropdownDemo /></DemoCard>
      <DemoCard title="Center button div" description="Center a button with a flexible layout."><CenterButtonDivDemo /></DemoCard>
      <DemoCard title="Center images" description="Center an illustration inside its container."><CenterImagesDemo /></DemoCard>
      <DemoCard title="Center tables" description="Center a small data table."><CenterTablesDemo /></DemoCard>
      <DemoCard title="Center vertically" description="Vertically align content in a fixed-height panel."><CenterVerticallyDemo /></DemoCard>
      <DemoCard title="Center website" description="A centered website hero layout."><CenterWebsiteDemo /></DemoCard>
      <DemoCard title="Centered menu link" description="Navigation links distributed around the center."><CenteredMenuLinkDemo /></DemoCard>
      <DemoCard title="Change background color with dropdown menu" description="Choose a color and update the preview background."><ChangeBackgroundColorDemo /></DemoCard>
      <DemoCard title="Change background on scroll" description="Scroll through sections to change the background."><ChangeBackgroundOnScrollDemo /></DemoCard>
      <DemoCard title="Changing active menu item on page scroll" description="Scroll the preview or select a section."><ActiveMenuOnScrollDemo /></DemoCard>
      <DemoCard title="Character counter" description="Count typed characters against a limit."><CharacterCounterDemo /></DemoCard>
      <DemoCard title="Chat Message" description="Send a message to update the conversation preview."><ChatMessageDemo /></DemoCard>
      <DemoCard title="Check checkbox" description="Toggle a checkbox and see its current state."><CheckCheckboxDemo /></DemoCard>
      <DemoCard title="Check if value isNumeric" description="Validate whether the entered value is numeric."><IsNumericDemo /></DemoCard>
      <DemoCard title="Checkout form" description="A small validated shipping form."><CheckoutFormDemo /></DemoCard>
      <DemoCard title="Circle Menu for mobile" description="A compact circular menu toggle."><CircleMenuDemo /></DemoCard>
      <DemoCard title="Circles dots" description="A decorative field of circles and dots."><CirclesDotsDemo /></DemoCard>
      <DemoCard title="classList" description="Toggle classes on a preview element."><ClassListDemo /></DemoCard>
      <DemoCard title="Clear input field" description="Clear the input with one click."><ClearInputDemo /></DemoCard>
      <DemoCard title="Clearfix" description="Contain floated content within its parent."><ClearfixDemo /></DemoCard>
      <DemoCard title="Click dropdowns" description="Open a menu and choose an action."><ClickDropdownDemo /></DemoCard>
      <DemoCard title="Closable list items" description="Remove individual tags from the list."><ClosableListItemsDemo /></DemoCard>
      <DemoCard title="Close" description="Dismiss and restore a small notice."><CloseDemo /></DemoCard>
      <DemoCard title="Collapsed sidebar" description="Expand or collapse the navigation sidebar."><CollapsedSidebarDemo /></DemoCard>
      <DemoCard title="Collapsed sidepanel" description="Toggle a contextual side panel."><CollapsedSidepanelDemo /></DemoCard>
      <DemoCard title="Collapsible" description="Expand content with a native disclosure element."><CollapsibleDemo /></DemoCard>
      <DemoCard title="Color picker" description="Choose a color and preview its swatch."><ColorPickerDemo /></DemoCard>
      <DemoCard title="Colorful Text" description="A bright gradient text treatment."><ColorfulTextDemo /></DemoCard>
      <DemoCard title="Column cards" description="Three responsive cards arranged in columns."><ColumnCardsDemo /></DemoCard>
      <DemoCard title="Coming soon page" description="A teaser panel for a soon-to-launch product."><ComingSoonDemo /></DemoCard>
      <DemoCard title="Compare" description="Drag the slider to compare before and after."><CompareDemo /></DemoCard>
      <DemoCard title="Comparison table" description="Compare two plans across features."><ComparisonTableDemo /></DemoCard>
      <DemoCard title="Contact Chips" description="Add and remove email chips with Enter."><ContactChipsDemo /></DemoCard>
      <DemoCard title="Contact form" description="A simple form with required fields."><ContactFormDemo /></DemoCard>
      <DemoCard title="Contact Section" description="A clear contact call to action."><ContactSectionDemo /></DemoCard>
      <DemoCard title="Container Cover" description="Text over a layered cover illustration."><ContainerCoverDemo /></DemoCard>
      <DemoCard title="Container Scroll Animation" description="Scroll through animated content panels."><ContainerScrollAnimationDemo /></DemoCard>
      <DemoCard title="Contenteditable border" description="Edit the note and focus the border."><ContenteditableBorderDemo /></DemoCard>
      <DemoCard title="Copy text to clipboard" description="Copy a text snippet to your clipboard."><ClipboardDemo variant="text" /></DemoCard>
      <DemoCard title="Copy to clipboard" description="Copy a command, with visible clipboard feedback."><ClipboardDemo variant="copy" /></DemoCard>
      <DemoCard title="Countdown timer" description="A short live countdown with a restart control."><CountdownTimerDemo /></DemoCard>
      <DemoCard title="Coupon" description="Apply or remove a promotional offer."><CouponDemo /></DemoCard>
      <DemoCard title="Create zoom in and out an image" description="Adjust the image scale with a slider."><ZoomImageDemo /></DemoCard>
      <DemoCard title="Crud" description="Create and delete a short task list."><CrudDemo /></DemoCard>
      <DemoCard title="Cursor" description="A custom pointer indicator follows the cursor."><CursorDemo /></DemoCard>
      <DemoCard title="Curtain Menu" description="Reveal a full overlay navigation menu."><CurtainMenuDemo /></DemoCard>
      <DemoCard title="Custom checkbox" description="A styled checkbox that retains native semantics."><CustomCheckboxDemo /></DemoCard>
      <DemoCard title="Custom file upload" description="Choose an image and display its filename."><CustomFileUploadDemo /></DemoCard>
      <DemoCard title="Custom radio" description="Choose between two styled radio options."><CustomRadioDemo /></DemoCard>
      <DemoCard title="Custom scrollbar" description="A scrollable list with a themed scrollbar."><CustomScrollbarDemo /></DemoCard>
      <DemoCard title="Custom select" description="A styled native select control."><CustomSelectDemo /></DemoCard>
      <DemoCard title="Cutout text" description="Bold text cut into a color-field backdrop."><CutoutTextDemo /></DemoCard>
      <DemoCard title="Dashboard" description="Switch between admin and backend dashboard templates."><DashboardDemo /></DemoCard>
      <DemoCard title="Datatable" description="Search and sort a compact data table."><DatatableDemo /></DemoCard>
      <DemoCard title="Datepicker" description="Choose a date and time with a native picker."><DatepickerDemo /></DemoCard>
      <DemoCard title="Delete modal" description="Confirm or cancel a destructive action."><DeleteModalDemo /></DemoCard>
      <DemoCard title="Detect capslock" description="Show a warning when Caps Lock is enabled."><DetectCapsLockDemo /></DemoCard>
      <DemoCard title="Detect user Browser" description="Identify the current browser from its user-agent."><DetectBrowserDemo /></DemoCard>
      <DemoCard title="Device look" description="Preview a page inside different device frames."><DeviceLookDemo /></DemoCard>
      <DemoCard title="Direction Aware Hover" description="Reveal the hover state from the nearest edge."><DirectionAwareHoverDemo /></DemoCard>
      <DemoCard title="Disable right click" description="Suppress the context menu only inside this preview."><DisableRightClickDemo /></DemoCard>
      <DemoCard title="Display element hover" description="Reveal additional details while hovering."><DisplayElementHoverDemo /></DemoCard>
      <DemoCard title="Divider" description="Decorative, labeled, and vertical divider styles."><DividerDemo /></DemoCard>
      <DemoCard title="Download buttons" description="Download generated CSV and text files."><DownloadFileDemo /></DemoCard>
      <DemoCard title="Download link" description="A direct local data-URL download link."><DownloadLinkDemo /></DemoCard>
      <DemoCard title="Draggable html element" description="Drag a card into its drop target."><DraggableHtmlDemo /></DemoCard>
      <DemoCard title="Dropdown in sidenav" description="Expand and collapse a sidebar submenu."><DropdownSidenavDemo /></DemoCard>
      <DemoCard title="Dropdown in topnav" description="Open a menu anchored to the top navigation."><DropdownTopnavDemo /></DemoCard>
      <DemoCard title="Dropmorphism" description="A soft, tactile neumorphic button."><DropmorphismDemo /></DemoCard>
      <DemoCard title="Dropup" description="Open a menu upward from its trigger."><DropupDemo /></DemoCard>
      <DemoCard title="Emailer" description="Subscribe to a newsletter with an email field."><EmailerDemo /></DemoCard>
      <DemoCard title="Empty input validation" description="Show a required-field message when the field is empty."><EmptyInputValidationDemo /></DemoCard>
      <DemoCard title="Equal height" description="Cards stretch to a consistent height in a row."><EqualHeightDemo /></DemoCard>
      <DemoCard title="Equal width nav links" description="Navigation items share the available width."><EqualWidthNavDemo /></DemoCard>
      <DemoCard title="Evervault Card" description="A pointer-reactive encrypted card reveal."><EvervaultCardDemo /></DemoCard>
      <DemoCard title="Example website" description="A miniature editorial storefront layout."><ExampleWebsiteDemo /></DemoCard>
      <DemoCard title="Expandable Cards" description="Select a card to reveal its expanded details."><ExpandableCardsDemo /></DemoCard>
      <DemoCard title="Expanding grid" description="Expand a grid tile to reveal more information."><ExpandingGridDemo /></DemoCard>
      <FurtherComponents />
    </>
  )
}

export default AdditionalComponents

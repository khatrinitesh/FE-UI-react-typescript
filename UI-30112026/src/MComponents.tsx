import { useRef, useState, type UIEvent } from 'react'
import DemoCard from './components/DemoCard'
import NComponents from './NComponents'

function MacbookScrollDemo() {
  const [progress, setProgress] = useState(0)
  function updateProgress(event: UIEvent<HTMLDivElement>) {
    const element = event.currentTarget
    const scrollable = element.scrollHeight - element.clientHeight
    setProgress(scrollable > 0 ? element.scrollTop / scrollable : 0)
  }

  return (
    <div className="macbook-scroll-demo">
      <div className="macbook-screen">
        <div className="macbook-page" onScroll={updateProgress}>
          <span>STUDIO JOURNAL / 2026</span>
          <strong>A slower kind<br />of looking.</strong>
          <p>Scroll the page inside the screen to follow the reading progress.</p>
          <i /><i /><i />
        </div>
      </div>
      <div className="macbook-base" />
      <div className="macbook-progress"><span style={{ width: `${progress * 100}%` }} /></div>
    </div>
  )
}

function MagneticEffectsDemo() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  return (
    <div className="magnetic-effects-demo" onPointerLeave={() => setOffset({ x: 0, y: 0 })} onPointerMove={(event) => {
      const bounds = event.currentTarget.getBoundingClientRect()
      setOffset({ x: (event.clientX - bounds.left - bounds.width / 2) * .18, y: (event.clientY - bounds.top - bounds.height / 2) * .18 })
    }}>
      <button onClick={() => setOffset({ x: 0, y: 0 })} style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }} type="button">Move toward me <span aria-hidden="true">↗</span></button>
    </div>
  )
}

function MailtoDemo() {
  return (
    <div className="mailto-demo">
      <span>HAVE A QUESTION?</span>
      <a href="mailto:hello@example.com">hello@example.com <i aria-hidden="true">↗</i></a>
      <small>Opens your default email app.</small>
    </div>
  )
}

function MarkdownEditorDemo() {
  const [markdown, setMarkdown] = useState('# A little note\n\n- Start with an idea\n- Give it room to grow')
  const lines = markdown.split('\n')
  return (
    <div className="markdown-editor-demo">
      <label>Markdown<textarea aria-label="Markdown source" onChange={(event) => setMarkdown(event.target.value)} value={markdown} /></label>
      <div className="markdown-preview"><span>PREVIEW</span>{lines.map((line, index) => line.startsWith('# ') ? <strong key={index}>{line.slice(2)}</strong> : line.startsWith('- ') ? <p className="markdown-list-line" key={index}><i>•</i>{line.slice(2)}</p> : <p key={index}>{line || '\u00a0'}</p>)}</div>
    </div>
  )
}

function MaterialInputDemo() {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  return (
    <label className={`material-input-demo ${(focused || value) ? 'is-raised' : ''}`}>
      <span>Email address</span>
      <input onBlur={() => setFocused(false)} onChange={(event) => setValue(event.target.value)} onFocus={() => setFocused(true)} type="email" value={value} />
      <i />
    </label>
  )
}

function MediaQueriesDemo() {
  return (
    <div className="media-queries-demo">
      <span>RESPONSIVE PREVIEW</span>
      <div className="media-query-layout">
        <article><i>01</i><strong>Wide layout</strong><small>Cards sit side by side.</small></article>
        <article><i>02</i><strong>Compact layout</strong><small>They stack on narrow screens.</small></article>
      </div>
      <small className="media-query-note">Resize the page to see the breakpoint.</small>
    </div>
  )
}

function MeetTheTeamDemo() {
  const members = [
    { initials: 'AM', name: 'Avery Morgan', role: 'Creative director' },
    { initials: 'JL', name: 'Jordan Lee', role: 'Design lead' },
    { initials: 'SK', name: 'Sam Kim', role: 'Product designer' },
  ]
  return (
    <div className="meet-team-demo">
      {members.map((member, index) => <article key={member.name}><div className={`team-avatar team-avatar--${index + 1}`}>{member.initials}</div><strong>{member.name}</strong><span>{member.role}</span></article>)}
    </div>
  )
}

function MegaMenuDemo() {
  const [open, setOpen] = useState(false)
  return (
    <nav aria-label="Mega menu preview" className="mega-menu-demo">
      <button aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">Explore <span aria-hidden="true">⌄</span></button>
      {open && <div className="mega-menu-panel">
        <section><span>DISCOVER</span><a href="#component-grid">Our approach</a><a href="#component-grid">Materials</a></section>
        <section><span>INSPIRATION</span><a href="#component-grid">Field notes</a><a href="#component-grid">Selected work</a></section>
        <aside><strong>Make space<br />for good ideas.</strong><small>Explore the studio ↗</small></aside>
      </div>}
    </nav>
  )
}

function MenuIconHamburgerDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className={`hamburger-demo ${open ? 'is-open' : ''}`}>
      <button aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)} type="button"><span /><span /><span /></button>
      <small>{open ? 'Menu is open' : 'Menu is closed'}</small>
    </div>
  )
}

function MeteorsDemo() {
  return (
    <div className="meteors-demo">
      {Array.from({ length: 8 }, (_, index) => <i key={index} style={{ left: `${8 + index * 12}%`, top: `${8 + (index % 4) * 18}%`, animationDelay: `${index * 350}ms` }} />)}
      <strong>MAKE A WISH</strong>
      <span>A quiet night sky</span>
    </div>
  )
}

function MobileAppDevelopmentDemo() {
  const [installed, setInstalled] = useState(false)
  return (
    <div className="mobile-app-demo">
      <div className="app-icon">F</div>
      <div><strong>Fieldnotes</strong><span>Ideas for everyday</span><small>★★★★★ <i>4.9</i></small></div>
      <button onClick={() => setInstalled((value) => !value)} type="button">{installed ? 'OPEN' : 'GET'}</button>
    </div>
  )
}

function MobileMenuDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className={`mobile-menu-demo ${open ? 'is-open' : ''}`}>
      <header><strong>ATELIER</strong><button aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">{open ? 'Close ×' : 'Menu ☰'}</button></header>
      {open && <nav aria-label="Mobile menu links">{['Work', 'Studio', 'Journal', 'Contact'].map((item, index) => <a href="#component-grid" key={item}><span>0{index + 1}</span>{item}<i>↗</i></a>)}</nav>}
    </div>
  )
}

function ModalBoxesDemo() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  return (
    <div className="modal-boxes-demo">
      <button className="demo-button" onClick={() => dialogRef.current?.showModal()} type="button">Open dialog</button>
      <dialog className="modal-dialog" ref={dialogRef}>
        <button aria-label="Close dialog" className="modal-close" onClick={() => dialogRef.current?.close()} type="button">×</button>
        <span>STUDIO UPDATE</span>
        <strong>A little more room<br />to create.</strong>
        <p>This native dialog uses the <code>::backdrop</code> pseudo-element.</p>
        <button className="demo-button" onClick={() => dialogRef.current?.close()} type="button">Got it</button>
      </dialog>
    </div>
  )
}

function ModalImagesDemo() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState('Soft light')
  const images = ['Soft light', 'Open fields', 'Quiet forms']
  function openImage(name: string) {
    setSelected(name)
    dialogRef.current?.showModal()
  }
  return (
    <div className="modal-images-demo">
      <div>{images.map((image, index) => <button aria-label={`Open ${image} image`} className={`modal-image-thumb modal-image-thumb--${index + 1}`} key={image} onClick={() => openImage(image)} type="button"><span>↗</span></button>)}</div>
      <dialog className="modal-image-dialog" ref={dialogRef}>
        <div className="modal-image-art"><span>{selected}</span></div>
        <button aria-label="Close image" onClick={() => dialogRef.current?.close()} type="button">×</button>
      </dialog>
    </div>
  )
}

function MoreButtonInNavDemo() {
  const [open, setOpen] = useState(false)
  return (
    <nav aria-label="More navigation links" className="more-button-nav-demo">
      <a href="#component-grid">Work</a><a href="#component-grid">Studio</a>
      <div><button aria-expanded={open} onClick={() => setOpen((value) => !value)} type="button">More <span>⌄</span></button>
        {open && <div className="more-nav-links"><a href="#component-grid">Journal</a><a href="#component-grid">Careers</a><a href="#component-grid">Contact</a></div>}
      </div>
    </nav>
  )
}

function MovingBorderDemo() {
  return <button className="moving-border-demo" type="button"><span>Follow the moving border</span></button>
}

function MultipleStepFormLoaderDemo() {
  const steps = ['Your details', 'Preferences', 'Review']
  const [step, setStep] = useState(0)
  const complete = step === steps.length
  return (
    <div className="multiple-step-loader-demo">
      <div className="step-loader-track"><span style={{ width: `${(step / steps.length) * 100}%` }} /></div>
      <small>{complete ? 'Complete' : `STEP ${step + 1} OF ${steps.length}`}</small>
      <strong>{complete ? 'All set!' : steps[step]}</strong>
      <div className="step-loader-actions">
        <button disabled={step === 0 || complete} onClick={() => setStep((value) => value - 1)} type="button">Back</button>
        <button disabled={complete} onClick={() => setStep((value) => Math.min(steps.length, value + 1))} type="button">{step === steps.length - 1 ? 'Finish' : 'Continue'} →</button>
      </div>
    </div>
  )
}

function MusicPlayerDemo() {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(36)
  return (
    <div className="music-player-demo">
      <div className="music-cover"><span>FIELD<br />RECORDS</span></div>
      <div className="music-track"><span>NOW PLAYING</span><strong>Soft Morning</strong><small>Studio Sessions · 2026</small></div>
      <button aria-label={playing ? 'Pause music' : 'Play music'} onClick={() => setPlaying((value) => !value)} type="button">{playing ? 'Ⅱ' : '▶'}</button>
      <div className="music-progress"><input aria-label="Track progress" max="100" min="0" onChange={(event) => setProgress(Number(event.target.value))} type="range" value={progress} /><span><small>1:12</small><small>3:28</small></span></div>
      <small className="music-player-note">{playing ? 'Playing preview' : 'Playback preview · no audio stream'}</small>
    </div>
  )
}

function MComponents() {
  return (
    <>
      <DemoCard title="Macbook scroll" description="Scroll a small page inside a laptop frame and track progress."><MacbookScrollDemo /></DemoCard>
      <DemoCard title="Magnetic effects" description="The button gently follows your pointer."><MagneticEffectsDemo /></DemoCard>
      <DemoCard title="Mailto" description="Open an email draft using a mailto link."><MailtoDemo /></DemoCard>
      <DemoCard title="Markdown editor" description="Edit simple Markdown and see a safe local preview."><MarkdownEditorDemo /></DemoCard>
      <DemoCard title="Material input" description="A floating-label field with a focus underline."><MaterialInputDemo /></DemoCard>
      <DemoCard title="Media queries" description="A layout that changes at a responsive breakpoint."><MediaQueriesDemo /></DemoCard>
      <DemoCard title="Meet the team" description="A small team card layout with local initials avatars."><MeetTheTeamDemo /></DemoCard>
      <DemoCard title="Mega Menu" description="Open a wide navigation panel with grouped links."><MegaMenuDemo /></DemoCard>
      <DemoCard title="Menu icon hamburger" description="Toggle a three-line menu icon into a close mark."><MenuIconHamburgerDemo /></DemoCard>
      <DemoCard title="Meteors" description="Animated meteor streaks across a night sky."><MeteorsDemo /></DemoCard>
      <DemoCard title="Mobile app development" description="A mobile app listing with an install-state button."><MobileAppDevelopmentDemo /></DemoCard>
      <DemoCard title="Mobile menu" description="Expand a compact mobile navigation panel."><MobileMenuDemo /></DemoCard>
      <DemoCard title="Modal boxes dialog backdrop pseudo element" description="A native dialog styled with the ::backdrop pseudo-element."><ModalBoxesDemo /></DemoCard>
      <DemoCard title="Modal images" description="Open a selected image in a native modal dialog."><ModalImagesDemo /></DemoCard>
      <DemoCard title="More button in nav" description="Reveal additional links from a navigation button."><MoreButtonInNavDemo /></DemoCard>
      <DemoCard title="Moving border" description="A gradient border moves around the button."><MovingBorderDemo /></DemoCard>
      <DemoCard title="Multiple step form loader" description="Progress through a simple three-step loading flow."><MultipleStepFormLoaderDemo /></DemoCard>
      <DemoCard title="Music Player" description="A local music-player interface with playback controls."><MusicPlayerDemo /></DemoCard>
      <NComponents />
    </>
  )
}

export default MComponents

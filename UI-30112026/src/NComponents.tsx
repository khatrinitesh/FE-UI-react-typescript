import { useState } from 'react'
import DemoCard from './components/DemoCard'

function NavbarOnImageDemo() {
  const [active, setActive] = useState('Journal')
  const links = ['Studio', 'Work', 'Journal']
  return (
    <div className="navbar-on-image-demo">
      <div className="navbar-image-art" />
      <nav aria-label="Image overlay navigation">
        <strong>FIELD / FORM</strong>
        <div>{links.map((link) => <button aria-current={active === link ? 'page' : undefined} className={active === link ? 'is-active' : ''} key={link} onClick={() => setActive(link)} type="button">{link}</button>)}</div>
        <button className="navbar-image-cta" type="button">Visit the studio ↗</button>
      </nav>
      <div className="navbar-image-copy"><span>ISSUE NO. 08</span><strong>Find beauty<br />in the everyday.</strong></div>
    </div>
  )
}

function NavbarWithIconsDemo() {
  const [active, setActive] = useState('Home')
  const items = [
    { icon: '⌂', label: 'Home' },
    { icon: '▦', label: 'Explore' },
    { icon: '♡', label: 'Saved' },
    { icon: '☻', label: 'Profile' },
  ]
  return (
    <nav aria-label="Navigation with icons" className="navbar-with-icons-demo">
      {items.map((item) => <button aria-current={active === item.label ? 'page' : undefined} className={active === item.label ? 'is-active' : ''} key={item.label} onClick={() => setActive(item.label)} type="button}><span aria-hidden="true">{item.icon}</span><small>{item.label}</small></button>)}
    </nav>
  )
}

function NeumorphismDemo() {
  const [pressed, setPressed] = useState(false)
  return (
    <div className="neumorphism-demo">
      <button aria-pressed={pressed} className={pressed ? 'is-pressed' : ''} onClick={() => setPressed((value) => !value)} type="button"><span aria-hidden="true">◉</span></button>
      <strong>{pressed ? 'Pressed softly' : 'A softer surface'}</strong>
      <small>Toggle the raised control.</small>
    </div>
  )
}

function NewsletterDemo() {
  const [subscribed, setSubscribed] = useState(false)
  return (
    <form className="newsletter-demo" onSubmit={(event) => { event.preventDefault(); setSubscribed(true) }}>
      <span>THE SUNDAY LETTER</span>
      <strong>A little inspiration,<br />delivered thoughtfully.</strong>
      <div><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" onChange={() => setSubscribed(false)} placeholder="Email address" required type="email" /><button type="submit">{subscribed ? 'Joined ✓' : 'Sign up →'}</button></div>
      <small aria-live="polite">{subscribed ? 'Thanks for joining us.' : 'One considered note each week.'}</small>
    </form>
  )
}

function NextPreviousButtonsDemo() {
  const slides = [
    { number: '01', title: 'Gather ideas', text: 'Start with a little curiosity.' },
    { number: '02', title: 'Find a direction', text: 'Let the details guide you.' },
    { number: '03', title: 'Make it real', text: 'Bring the thoughtful work to life.' },
  ]
  const [slide, setSlide] = useState(0)
  function move(direction: number) {
    setSlide((value) => (value + direction + slides.length) % slides.length)
  }
  return (
    <div className="next-previous-demo">
      <div><span>{slides[slide].number} / 0{slides.length}</span><strong>{slides[slide].title}</strong><p>{slides[slide].text}</p></div>
      <nav aria-label="Slide navigation">
        <button aria-label="Previous slide" onClick={() => move(-1)} type="button">←</button>
        <button aria-label="Next slide" onClick={() => move(1)} type="button">→</button>
      </nav>
    </div>
  )
}

function NotesDemo() {
  const [note, setNote] = useState('Remember to leave room for the unexpected.')
  const [saved, setSaved] = useState(false)
  return (
    <div className="notes-demo">
      <label htmlFor="quick-note">QUICK NOTE</label>
      <textarea id="quick-note" onChange={(event) => { setNote(event.target.value); setSaved(false) }} value={note} />
      <div><small>{note.length} characters</small><button onClick={() => setSaved(true)} type="button">{saved ? 'Saved ✓' : 'Save note'}</button></div>
      <span aria-live="polite">{saved ? 'Saved in this preview.' : 'Your note stays in this page.'}</span>
    </div>
  )
}

function NotificationButtonDemo() {
  const [open, setOpen] = useState(false)
  const [unread, setUnread] = useState(2)
  return (
    <div className="notification-button-demo">
      <button aria-expanded={open} aria-label={`Notifications, ${unread} unread`} className="notification-trigger" onClick={() => setOpen((value) => !value)} type="button">
        <span aria-hidden="true">♧</span>{unread > 0 && <i>{unread}</i>}
      </button>
      {open && <div aria-label="Notifications" className="notification-panel" role="region">
        <header><strong>Notifications</strong><button onClick={() => setUnread(0)} type="button">Mark all read</button></header>
        <p><i className={unread > 0 ? 'is-unread' : ''} />Your new collection is ready.</p>
        <p><i className={unread > 0 ? 'is-unread' : ''} />Avery shared a studio update.</p>
        {unread === 0 && <small>You're all caught up.</small>}
      </div>}
    </div>
  )
}

function NComponents() {
  return (
    <>
      <DemoCard title="Navbar on image" description="Overlay navigation on a locally illustrated cover."><NavbarOnImageDemo /></DemoCard>
      <DemoCard title="Navbar with icons" description="A compact navigation bar with icons and an active state."><NavbarWithIconsDemo /></DemoCard>
      <DemoCard title="Neumorphism" description="A soft raised control with a pressed state."><NeumorphismDemo /></DemoCard>
      <DemoCard title="Newsletter" description="A local email signup form with a confirmation state."><NewsletterDemo /></DemoCard>
      <DemoCard title="Next previous buttons" description="Navigate through a small carousel in either direction."><NextPreviousButtonsDemo /></DemoCard>
      <DemoCard title="Notes" description="Edit and save a note locally in the preview."><NotesDemo /></DemoCard>
      <DemoCard title="Notification button" description="Open notifications and clear their unread indicators."><NotificationButtonDemo /></DemoCard>
    </>
  )
}

export default NComponents

import AnimatedBackdrop from './components/AnimatedBackdrop'
import TypingTest from './components/TypingTest'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <AnimatedBackdrop />
      <header className="topbar">
        <a className="brand" href="/" aria-label="Keyflow home">
          <span className="brand-mark" aria-hidden="true">k</span>
          <span>keyflow</span>
        </a>
        <span className="topbar-note">A little practice goes a long way.</span>
        <div className="github-link">
          <span className="status-dot" aria-hidden="true" />
          made for focus
        </div>
      </header>

      <TypingTest />

      <footer className="page-footer">
        <span>Find your flow, one keystroke at a time.</span>
        <span className="footer-decoration" aria-hidden="true">✳</span>
      </footer>
    </main>
  )
}

export default App

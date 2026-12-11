import { useEffect, useMemo, useRef, useState } from 'react'

const DURATIONS = [15, 30, 60] as const

const PROMPTS = [
  'The secret of getting ahead is getting started. The secret of getting started is breaking your complex overwhelming tasks into small manageable tasks, and starting on the first one.',
  'Almost everything will work again if you unplug it for a few minutes, including you. Take a breath, find your rhythm, and let the next small step be enough.',
  'Great things are done by a series of small things brought together. Keep your hands relaxed, look ahead, and let every keystroke move you forward.',
]

type TestStatus = 'ready' | 'running' | 'finished'

function TypingTest() {
  const [duration, setDuration] = useState<number>(30)
  const [promptIndex, setPromptIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [elapsed, setElapsed] = useState(0)
  const [status, setStatus] = useState<TestStatus>('ready')
  const startedAt = useRef<number | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const prompt = PROMPTS[promptIndex]
  const correctCharacters = useMemo(
    () => [...typed].reduce((count, character, index) => count + Number(character === prompt[index]), 0),
    [prompt, typed],
  )
  const accuracy = typed.length ? Math.round((correctCharacters / typed.length) * 100) : 100
  const minutes = elapsed / 60
  const wpm = minutes > 0 ? Math.round(correctCharacters / 5 / minutes) : 0
  const remaining = Math.max(0, duration - elapsed)

  useEffect(() => {
    if (status !== 'running') return

    const timer = window.setInterval(() => {
      if (startedAt.current === null) return
      const nextElapsed = Math.min((Date.now() - startedAt.current) / 1000, duration)
      setElapsed(nextElapsed)
      if (nextElapsed >= duration) setStatus('finished')
    }, 100)

    return () => window.clearInterval(timer)
  }, [duration, status])

  const handleTyping = (value: string) => {
    if (status === 'finished') return
    const nextValue = value.slice(0, prompt.length)
    setTyped(nextValue)

    if (nextValue.length > 0 && status === 'ready') {
      startedAt.current = Date.now()
      setStatus('running')
    }

    if (nextValue.length === prompt.length) {
      if (startedAt.current !== null) setElapsed(Math.min((Date.now() - startedAt.current) / 1000, duration))
      setStatus('finished')
    }
  }

  const resetTest = (nextPrompt = false) => {
    if (nextPrompt) setPromptIndex((current) => (current + 1) % PROMPTS.length)
    setTyped('')
    setElapsed(0)
    setStatus('ready')
    startedAt.current = null
    inputRef.current?.focus()
  }

  const handleDurationChange = (nextDuration: number) => {
    setDuration(nextDuration)
    resetTest()
  }

  return (
    <section className="test-page" aria-labelledby="page-title">
      <div className="intro">
        <div className="eyebrow"><span className="eyebrow-line" /> YOUR DAILY DOSE OF FLOW</div>
        <h1 id="page-title">Words in motion<span>.</span></h1>
        <p>Find your rhythm. See how fast your thoughts can fly.</p>
      </div>

      <div className="test-card">
        <div className="test-toolbar">
          <div className="mode-label"><span className="mode-icon">⌨</span> typing test</div>
          <div className="duration-picker" role="group" aria-label="Test duration">
            {DURATIONS.map((seconds) => (
              <button
                className={duration === seconds ? 'duration-button is-selected' : 'duration-button'}
                key={seconds}
                type="button"
                aria-pressed={duration === seconds}
                onClick={() => handleDurationChange(seconds)}
              >
                {seconds}s
              </button>
            ))}
          </div>
        </div>

        <div className="stats-row" aria-live="polite">
          <div className="stat-block"><span className="stat-label">WPM</span><strong>{wpm}</strong></div>
          <div className="stat-block"><span className="stat-label">ACCURACY</span><strong>{accuracy}<small>%</small></strong></div>
          <div className="stat-block stat-timer">
            <span className="stat-label">TIME LEFT</span>
            <strong className={remaining <= 5 && status === 'running' ? 'time-warning' : ''}>
              {Math.ceil(remaining).toString().padStart(2, '0')}<small>s</small>
            </strong>
          </div>
        </div>

        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${Math.min((typed.length / prompt.length) * 100, 100)}%` }} />
        </div>

        <div className="prompt-wrap">
          <p className="prompt-text" aria-label="Text to type">
            {[...prompt].map((character, index) => {
              const isTyped = index < typed.length
              const isCorrect = isTyped && typed[index] === character
              const className = [
                'prompt-character',
                isTyped ? (isCorrect ? 'is-correct' : 'is-incorrect') : '',
                index === typed.length && status !== 'finished' ? 'is-current' : '',
              ].filter(Boolean).join(' ')
              return <span className={className} key={`${index}-${character}`}>{character}</span>
            })}
          </p>
        </div>

        <label className="typing-label" htmlFor="typing-input">
          {status === 'ready' ? 'Start typing here' : status === 'finished' ? 'Test complete' : 'Keep going'}
        </label>
        <textarea
          ref={inputRef}
          id="typing-input"
          className="typing-input"
          value={typed}
          onChange={(event) => handleTyping(event.target.value)}
          onPaste={(event) => event.preventDefault()}
          disabled={status === 'finished'}
          placeholder="Click here and begin typing the passage above..."
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-describedby="typing-hint"
        />
        <div className="card-bottom">
          <span id="typing-hint" className="typing-hint">
            {status === 'ready' ? <><kbd>tip</kbd> Accuracy counts, so take your time.</> : status === 'finished' ? 'Nice work. Ready for another round?' : 'Your timer started with your first keystroke.'}
          </span>
          <button className="restart-button" type="button" onClick={() => resetTest(status === 'finished')}>
            <span aria-hidden="true">↻</span> {status === 'finished' ? 'Try another' : 'Restart'}
          </button>
        </div>
      </div>

      {status === 'finished' && (
        <p className="result-message" role="status">
          Round complete — <strong>{wpm} WPM</strong> with <strong>{accuracy}% accuracy</strong>.
        </p>
      )}
      <div className="bottom-note"><span className="note-star">✳</span> NO PRESSURE. JUST PROGRESS.</div>
    </section>
  )
}

export default TypingTest

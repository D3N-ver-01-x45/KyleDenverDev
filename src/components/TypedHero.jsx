import { useEffect, useState } from 'react'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
// Small random wobble so it feels like a person typing
const keyDelay = (base) => base + Math.random() * base * 0.8

// Terminal-style name line: "$ whoami" then your label types out
export function TypedLabel({ text, className = '' }) {
  const [shown, setShown] = useState(() => (still() ? text : ''))
  const [done, setDone] = useState(() => still())

  useEffect(() => {
    if (still()) return
    let alive = true
    ;(async () => {
      await wait(350)
      for (let i = 1; i <= text.length && alive; i++) {
        setShown(text.slice(0, i))
        await wait(keyDelay(22))
      }
      if (alive) setDone(true)
    })()
    return () => {
      alive = false
    }
  }, [text])

  return (
    <p className={className} aria-label={text}>
      <span aria-hidden="true" className="relative block">
        {/* invisible full line reserves the space, so wrapping on phones doesn't push the page */}
        <span className="invisible">
          $ whoami {text}
          <span className="ml-0.5 inline-block w-[0.55em]" />
        </span>
        <span className="absolute inset-0">
          <span className="text-accent-ink">$ whoami</span> <span className="text-ink/80">{shown}</span>
          <span className={`ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-accent-ink ${done ? 'blink' : ''}`} />
        </span>
      </span>
    </p>
  )
}

// Headline: types line 1, then line 2, then keeps rotating line 2 through `rotate`
// (always coming back to your main line). Space is reserved so nothing below jumps.
export function TypedHeadline({ lines, rotate = [], className = '', accentClass = '' }) {
  const words = [lines[1], ...rotate.filter((w) => w !== lines[1])]
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '')
  const [first, setFirst] = useState(() => (still() ? lines[0] : ''))
  const [second, setSecond] = useState(() => (still() ? lines[1] : ''))
  const [line, setLine] = useState(1) // which line the caret is on

  useEffect(() => {
    if (still()) return
    let alive = true
    const type = async (setter, text, speed) => {
      for (let i = 1; i <= text.length && alive; i++) {
        setter(text.slice(0, i))
        await wait(keyDelay(speed))
      }
    }
    const erase = async (text) => {
      for (let i = text.length - 1; i >= 0 && alive; i--) {
        setSecond(text.slice(0, i))
        await wait(28)
      }
    }
    ;(async () => {
      await wait(1300) // let the name line type first
      await type(setFirst, lines[0], 70)
      if (!alive) return
      setLine(2)
      await wait(180)
      await type(setSecond, words[0], 65)
      if (words.length < 2) return
      // rotate: main line → others → back to main line, forever
      let k = 0
      while (alive) {
        await wait(k === 0 ? 3200 : 1700)
        await erase(words[k])
        k = (k + 1) % words.length
        await wait(220)
        await type(setSecond, words[k], 60)
      }
    })()
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines[0], lines[1], rotate.join('|')])

  const caret = <span className="blink ml-1 inline-block h-[0.82em] w-[0.09em] translate-y-[0.1em] bg-accent" />

  return (
    <h1 className={className} aria-label={`${lines[0]} ${lines[1]}`}>
      <span aria-hidden="true" className="relative block">
        {/* invisible copy keeps the size steady while typing */}
        <span className="invisible block">
          {lines[0]}
          <br />
          {longest}
        </span>
        <span className="absolute inset-0 block">
          {first}
          {line === 1 && caret}
          <br />
          <span className={accentClass}>{second}</span>
          {line === 2 && caret}
        </span>
      </span>
    </h1>
  )
}

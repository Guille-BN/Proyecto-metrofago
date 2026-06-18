import { useState, useEffect, useRef } from 'react'

const SCRAMBLE_CHARS = '$#jZ2pñ@!&?%^*~=+÷§'
const BG_CHARS = ['▮', '▯', '#', '·']
const TITLE = 'Metrófago'
const COLS = 36
const ROWS = 22

function randomChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
}

function randomBgChar() {
  return BG_CHARS[Math.floor(Math.random() * BG_CHARS.length)]
}

export default function CoralCitiesCover() {
  const [phase, setPhase] = useState('intro') // 'intro' | 'settled'
  const [displayChars, setDisplayChars] = useState([])
  const [bgGrid, setBgGrid] = useState([])
  const [opacity, setOpacity] = useState(0)
  const startTimeRef = useRef(null)
  const snakeTimerRef = useRef(null)

  // Init bg grid
  useEffect(() => {
    const grid = Array.from({ length: ROWS * COLS }, () => ({ char: '·', active: false }))
    setBgGrid(grid)
  }, [])

  // Phase 1: scramble + converge animation
  useEffect(() => {
    const chars = TITLE.split('')
    const TOTAL_DURATION = 3200 // ms
    const SETTLE_START = 1800 // when chars start locking in
    let raf

    startTimeRef.current = performance.now()

    function tick(now) {
      const elapsed = now - startTimeRef.current
      const progress = Math.min(elapsed / TOTAL_DURATION, 1)

      const newDisplay = chars.map((targetChar, i) => {
        const settleThreshold = SETTLE_START + (i / chars.length) * (TOTAL_DURATION - SETTLE_START - 200)
        if (elapsed >= settleThreshold) {
          return { char: targetChar, settled: true, key: i }
        } else {
          return { char: randomChar(), settled: false, key: i }
        }
      })

      setDisplayChars(newDisplay)
      setOpacity(Math.min(elapsed / 600, 1))

      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setPhase('settled')
        setDisplayChars(chars.map((c, i) => ({ char: c, settled: true, key: i })))
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Phase 2: background snake animation
  useEffect(() => {
    if (phase !== 'settled') return

    const total = ROWS * COLS
    let snakes = []

    function spawnSnake() {
      const startIdx = Math.floor(Math.random() * total)
      snakes.push({
        positions: [startIdx],
        maxLen: 8 + Math.floor(Math.random() * 16),
        alive: true,
        charType: Math.random() < 0.4 ? '▮' : Math.random() < 0.5 ? '▯' : Math.random() < 0.5 ? '#' : '·',
        headChar: Math.random() < 0.5 ? '▮' : '▯',
        dir: Math.floor(Math.random() * 4),
        age: 0,
      })
    }

    for (let i = 0; i < 4; i++) spawnSnake()

    function getNext(idx, dir) {
      const col = idx % COLS
      const row = Math.floor(idx / COLS)
      if (dir === 0) return col < COLS - 1 ? idx + 1 : null
      if (dir === 1) return row < ROWS - 1 ? idx + COLS : null
      if (dir === 2) return col > 0 ? idx - 1 : null
      if (dir === 3) return row > 0 ? idx - COLS : null
      return null
    }

    function step() {
      snakes = snakes.filter((s) => s.alive)

      if (snakes.length < 6 && Math.random() < 0.3) spawnSnake()

      snakes.forEach((snake) => {
        snake.age++
        if (Math.random() < 0.15) snake.dir = Math.floor(Math.random() * 4)

        const head = snake.positions[snake.positions.length - 1]
        const next = getNext(head, snake.dir)

        if (next === null || snake.positions.includes(next)) {
          const dirs = [0, 1, 2, 3].filter((d) => {
            const n = getNext(head, d)
            return n !== null && !snake.positions.includes(n)
          })
          if (dirs.length === 0) {
            snake.alive = false
            return
          }
          snake.dir = dirs[Math.floor(Math.random() * dirs.length)]
          const newNext = getNext(head, snake.dir)
          if (newNext !== null) snake.positions.push(newNext)
        } else {
          snake.positions.push(next)
        }

        if (snake.positions.length > snake.maxLen) snake.positions.shift()
        if (snake.age > 60) snake.alive = false
      })

      const grid = Array.from({ length: total }, () => ({ char: '·', active: false, isHead: false }))

      snakes.forEach((snake) => {
        snake.positions.forEach((pos, i) => {
          if (pos >= 0 && pos < total) {
            const isHead = i === snake.positions.length - 1
            grid[pos] = { char: isHead ? snake.headChar : snake.charType, active: true, isHead }
          }
        })
      })

      setBgGrid(grid)
    }

    const interval = setInterval(step, 80)
    snakeTimerRef.current = interval
    return () => clearInterval(interval)
  }, [phase])

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      {/* Background character grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          padding: '1rem',
          opacity: phase === 'settled' ? 1 : 0,
          transition: 'opacity 0.8s ease',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {bgGrid.map((cell, i) => (
          <span
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(10px, 1.1vw, 15px)',
              color: cell.active ? (cell.isHead ? '#0c44b0' : '#378add') : '#dce8f8',
              fontWeight: cell.isHead ? 'bold' : 'normal',
              transition: 'color 0.05s',
              lineHeight: 1,
            }}
          >
            {cell.char}
          </span>
        ))}
      </div>

      {/* Title */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        {/* Background blur plate so title is readable */}
        {phase === 'settled' && (
          <div
            style={{
              position: 'absolute',
              inset: '-2rem -3rem',
              background: 'rgba(255,255,255,0.55)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              borderRadius: '4px',
            }}
          />
        )}

        <div
          style={{
            position: 'relative',
            opacity,
            transition: 'opacity 0.3s',
            display: 'flex',
            letterSpacing: phase === 'settled' ? '0.18em' : '0.04em',
            transitionProperty: 'letter-spacing, opacity',
            transitionTimingFunction: 'ease',
            transitionDuration: '0.6s, 0.3s',
          }}
        >
          {displayChars.map((item, i) => (
            <span
              key={i}
              style={{
                fontSize: 'clamp(24px, 4.2vw, 64px)',
                fontWeight: '700',
                color: item.settled ? '#185fa5' : '#378add',
                fontFamily: "'Courier New', Courier, monospace",
                display: 'inline-block',
                minWidth: item.char === ' ' ? '0.5em' : undefined,
                transition: item.settled ? 'color 0.3s ease' : 'none',
                opacity: item.char === ' ' ? 0 : 1,
              }}
            >
              {item.char === ' ' ? '\u00A0' : item.char}
            </span>
          ))}
        </div>

        {phase === 'settled' && (
          <p
            style={{
              position: 'relative',
              fontSize: 'clamp(11px, 1.1vw, 15px)',
              color: '#378add',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              fontFamily: "'Courier New', Courier, monospace",
              opacity: 0,
              animation: 'fadeIn 1s ease 0.4s forwards',
              margin: 0,
            }}
          >
            Coral Cities
          </p>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

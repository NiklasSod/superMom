import type { CSSProperties } from 'react'
import './Snowfall.css'

type Snowflake = {
  id: number
  left: number 
  size: number 
  fallDuration: number 
  spinDuration: number 
  delay: number 
  opacity: number
  drift: number 
  glyph: string
}

type SnowflakeStyle = CSSProperties & {
  '--drift': string
}

const GLYPHS = ['❄', '❅', '❆', '✦']
const FLAKE_COUNT = 40

function random(min: number, max: number) {
  return min + Math.random() * (max - min)
}

const FLAKES: Snowflake[] = Array.from({ length: FLAKE_COUNT }, (_, id) => {
  const fallDuration = random(9, 22)
  return {
    id,
    left: random(0, 100),
    size: random(10, 26),
    fallDuration,
    spinDuration: random(4, 10),
    delay: -random(0, fallDuration),
    opacity: random(0.35, 0.85),
    drift: random(-40, 40),
    glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
  }
})

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={
            {
              left: `${flake.left}%`,
              animationDuration: `${flake.fallDuration}s`,
              animationDelay: `${flake.delay}s`,
              '--drift': `${flake.drift}px`,
            } as SnowflakeStyle
          }
        >
          <span
            className="snowflake__body"
            style={{
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              fontSize: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.spinDuration}s`,
              animationDelay: `${flake.delay}s`,
            }}
          >
            {flake.glyph}
          </span>
        </span>
      ))}
    </div>
  )
}

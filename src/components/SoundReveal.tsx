import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import recording from '../assets/Recording.m4a'
import './SoundReveal.css'

type SoundRevealProps = {
  children: ReactNode
  label?: string
  audioSrc?: string
}

export function SoundReveal({
  children,
  label = 'click me',
  audioSrc = recording,
}: SoundRevealProps) {
  const [revealed, setRevealed] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  function handleClick() {
    setRevealed(true)

    const audio = audioRef.current
    if (audio) {
      audio.currentTime = 0
      void audio.play().catch(() => {})
    }
  }

  return (
    <span className="sound-reveal">
      <audio ref={audioRef} src={audioSrc} preload="none" aria-hidden="true" />

      {revealed ? (
        <span className="sound-reveal__text">{children}</span>
      ) : (
        <button
          type="button"
          className="sound-reveal__button"
          onClick={handleClick}
        >
          {label}
        </button>
      )}
    </span>
  )
}

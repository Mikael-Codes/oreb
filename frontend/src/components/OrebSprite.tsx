import { useState, useEffect } from 'react'
import './OrebSprite.css'

interface Props {
  isSpeaking: boolean
  wordIndex?: number // 0 = first word, 1 = second word
}

type SpriteState = 'idle' | 'speak_1' | 'speak_2'

function OrebSprite({ isSpeaking, wordIndex = 0 }: Props) {
  const [spriteState, setSpriteState] = useState<SpriteState>('idle')
  const [shouldBlink, setShouldBlink] = useState(false)

  // Idle blinking (rarely)
  useEffect(() => {
    if (!isSpeaking) {
      const blinkInterval = setInterval(() => {
        const shouldBlinkNow = Math.random() < 0.02 // 2% chance to blink
        if (shouldBlinkNow) {
          setShouldBlink(true)
          setTimeout(() => setShouldBlink(false), 200)
        }
      }, 5000) // Check every 5 seconds

      return () => clearInterval(blinkInterval)
    }
  }, [isSpeaking])

  // Speaking animation based on word index
  useEffect(() => {
    if (!isSpeaking) {
      setSpriteState('idle')
      return
    }

    // Word 1 animation: idle → speak_1 → speak_2 → speak_1 → idle
    if (wordIndex === 0) {
      const sequence: SpriteState[] = ['idle', 'speak_1', 'speak_2', 'speak_1', 'idle']
      let index = 0
      
      const interval = setInterval(() => {
        setSpriteState(sequence[index])
        index++
        if (index >= sequence.length) {
          clearInterval(interval)
        }
      }, 150) // Each frame for 150ms

      return () => clearInterval(interval)
    }

    // Word 2 animation: idle → speak_1 → speak_2 → idle
    if (wordIndex === 1) {
      const sequence: SpriteState[] = ['idle', 'speak_1', 'speak_2', 'idle']
      let index = 0
      
      const interval = setInterval(() => {
        setSpriteState(sequence[index])
        index++
        if (index >= sequence.length) {
          clearInterval(interval)
        }
      }, 150)

      return () => clearInterval(interval)
    }
  }, [isSpeaking, wordIndex])

  // Determine which sprite to show
  const getSpritePath = () => {
    if (shouldBlink && !isSpeaking) {
      return '/sprites/oreb_blink.png'
    }
    
    switch (spriteState) {
      case 'speak_1':
        return '/sprites/oreb_speak_1.png'
      case 'speak_2':
        return '/sprites/oreb_speak_2.png'
      default:
        return '/sprites/oreb_idle.png'
    }
  }

  return (
    <img
      src={getSpritePath()}
      alt="Oreb"
      className="oreb-sprite-image"
    />
  )
}

export default OrebSprite

# Oreb Animation System

## Overview

Oreb has a sophisticated word-by-word animation system that makes each response visually distinct.

## Sprite States

1. **idle** - Default resting position (feathers relaxed)
2. **blink** - Eye-closing animation (rare, random)
3. **speak_1** - Beak slightly open
4. **speak_2** - Beak fully open

## Animation Sequences

### Word 1 Pattern
```
Timing: 0ms    150ms   300ms   450ms   600ms   750ms
State:  idle → speak_1 → speak_2 → speak_1 → idle
```

Why this pattern? It creates a "peak" at speak_2 (the middle of word 1), emphasizing the first word.

### Word 2 Pattern
```
Timing: 0ms    150ms   300ms   450ms
State:  idle → speak_1 → speak_2 → idle
```

Shorter and simpler - word 2 gets less emphasis.

### Pause Between Words
```
Timing: 0ms    200ms
State:  idle → [next word starts]
```

200ms pause gives natural rhythm to the two-word response.

## Idle Animations

When not speaking, Oreb has subtle idle behavior:

### Blinking
- **Frequency**: Checked every 5 seconds
- **Probability**: 2% chance per check
- **Duration**: 200ms
- **Trigger**: Completely random (no pattern)

This makes Oreb feel "alive" without being distracting.

## Technical Implementation

### Component Structure
```
Chat.tsx
  ├─ Manages speaking state and word timing
  └─ Calls OrebSprite with wordIndex

OrebSprite.tsx
  ├─ Receives isSpeaking + wordIndex props
  ├─ Manages sprite state transitions
  ├─ Handles blink randomization
  └─ Returns <img> with current sprite
```

### State Management
- `isSpeaking`: Boolean - Is Oreb currently animating?
- `wordIndex`: 0 or 1 - Which word is being spoken?
- `spriteState`: 'idle' | 'speak_1' | 'speak_2'
- `shouldBlink`: Boolean - Temporary blink state

### Timing Precision
All timings use `setTimeout` with `Promise` wrappers:
- Reliable frame transitions
- Non-blocking (doesn't freeze UI)
- Accurate to ~16ms (1 browser frame)

## Customization

### Adjust Word Timing
Edit `Chat.tsx` in the `speakWords()` function:

```typescript
// Increase word 1 duration
await new Promise(resolve => setTimeout(resolve, 1000)) // was 750ms

// Decrease pause between words
await new Promise(resolve => setTimeout(resolve, 100)) // was 200ms
```

### Adjust Frame Speed
Edit `OrebSprite.tsx` in the animation intervals:

```typescript
// Slower animation (200ms per frame)
}, 200) // was 150
```

### Increase Blinking Frequency
Edit `OrebSprite.tsx` in the blink logic:

```typescript
const shouldBlinkNow = Math.random() < 0.05 // 5% chance (was 2%)
}, 3000) // Check every 3 seconds (was 5000)
```

## Design Philosophy

The animation system respects Oreb's character:
- **Economy of motion**: No wasted frames
- **Clear intent**: Animation matches the verbal "peaks"
- **Subtle idle**: Present but not distracting
- **Pixel-perfect**: Each frame is hand-crafted

The two-word constraint extends to animation: every movement serves the communication of exactly two words.


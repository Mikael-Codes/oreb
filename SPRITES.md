# Oreb Sprites

Oreb uses **actual pixel art sprite images** for a polished, authentic look!

## Current Implementation

Oreb uses real sprite images located in `frontend/public/sprites/`:
- `oreb_idle.png` - Default resting state
- `oreb_blink.png` - Rare blinking animation (2% chance every 5 seconds)
- `oreb_speak_1.png` - First speaking frame (beak slightly open)
- `oreb_speak_2.png` - Second speaking frame (beak fully open)

## Animation Patterns

### Idle State
- Shows `oreb_idle.png` continuously
- Randomly shows `oreb_blink.png` for 200ms (2% chance every 5 seconds)

### Speaking - Word 1
Sequence: `idle → speak_1 → speak_2 → speak_1 → idle` (750ms total)
- Each frame: 150ms
- Creates a beak opening/closing effect

### Speaking - Word 2
Sequence: `idle → speak_1 → speak_2 → idle` (450ms total)
- Each frame: 150ms  
- Slightly shorter than word 1

Between words: 200ms pause on idle

## File Locations

```
frontend/public/sprites/
├── oreb_blink.png
├── oreb_idle.png
├── oreb_speak_1.png
└── oreb_speak_2.png
```

## Code Implementation

The animation logic is in:
- `frontend/src/components/OrebSprite.tsx` - Sprite selection and state management
- `frontend/src/components/Chat.tsx` - Word-by-word timing coordination

## Customizing Sprites

To use your own sprite images:

### 1. Add Your Sprites

Place your sprite images in `frontend/public/sprites/`:
```
frontend/public/sprites/
├── oreb_idle.png
├── oreb_speaking.png
└── oreb_wings_up.png
```

### 2. Modify OrebSprite.tsx

Replace the CSS-based sprite with an image:

```tsx
function OrebSprite({ isSpeaking }: Props) {
  return (
    <img 
      src="/sprites/oreb_speaking.png"
      alt="Oreb"
      className={`oreb-image ${isSpeaking ? 'speaking' : 'idle'}`}
    />
  )
}
```

### 3. Update Animations

Add CSS animations for your sprite:

```css
.oreb-image {
  width: 100px;
  height: 100px;
  image-rendering: pixelated;
  image-rendering: -moz-crisp-edges;
  image-rendering: crisp-edges;
}

.oreb-image.speaking {
  animation: spriteFlap 0.3s ease-in-out infinite;
}

@keyframes spriteFlap {
  0%, 100% { content: url('/sprites/oreb_idle.png'); }
  50% { content: url('/sprites/oreb_wings_up.png'); }
}
```

## Sprite Sheet Animation

For more complex animations, use a sprite sheet:

```css
.oreb-sprite-sheet {
  width: 100px;
  height: 100px;
  background-image: url('/sprites/oreb_sprite_sheet.png');
  background-size: 400px 100px; /* 4 frames */
  animation: walk 0.5s steps(4) infinite;
}

@keyframes walk {
  from { background-position: 0 0; }
  to { background-position: -400px 0; }
}
```

## Best Practices

- **Pixel art**: Use 16x16, 32x32, or 64x64px sprites
- **File format**: PNG with transparency for best quality
- **Compression**: Keep files small - aim for <10KB per frame
- **Consistent style**: Match the original Oreb aesthetic (grumpy bird!)

## Credits

Based on Oreb from the Book of the Long Sun by Gene Wolfe.


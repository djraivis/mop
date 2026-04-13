# Tilt Effect Implementation Guide

This document explains how the card tilt effect is implemented in the project so it can be reused elsewhere.

## Overview

The tilt effect creates a subtle 3D response when the mouse moves across a card. The card rotates slightly on the X and Y axes based on cursor position.

The implementation is intentionally lightweight:

- no animation library
- no heavy global parallax system
- only pointer-based updates on selected elements
- CSS variables control the transform

## Files Involved

- `app/lib/tilt.ts` — shared interaction logic
- `app/components/cards/DetailsCard/DetailsCard.tsx` — detail card usage
- `app/components/cards/DetailsCard/DetailsCard.module.css` — detail card tilt styling
- `app/components/sections/CategoryCards/CategoryCards.tsx` — homepage note card usage
- `app/components/sections/CategoryCards/CategoryCards.module.css` — homepage note card tilt styling

## Step 1: Shared Tilt Logic

The reusable logic lives in `app/lib/tilt.ts`.

### Key parts

- `MAX_TILT_DEG = 5`
- `resetTilt()` resets the card to a neutral angle
- `setTiltFromPointer()` calculates cursor position inside the element
- `tiltHandlers` exposes the event handlers for reuse

### Current implementation

```ts
import type { PointerEventHandler } from "react"

const MAX_TILT_DEG = 5

function resetTilt(element: HTMLElement) {
  element.style.setProperty("--tilt-x", "0deg")
  element.style.setProperty("--tilt-y", "0deg")
}

function setTiltFromPointer(element: HTMLElement, clientX: number, clientY: number) {
  const rect = element.getBoundingClientRect()
  const px = (clientX - rect.left) / rect.width
  const py = (clientY - rect.top) / rect.height

  const rotateX = (0.5 - py) * 2 * MAX_TILT_DEG
  const rotateY = (px - 0.5) * 2 * MAX_TILT_DEG

  element.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`)
  element.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`)
}

const handlePointerMove: PointerEventHandler<HTMLElement> = (event) => {
  if (event.pointerType && event.pointerType !== "mouse") {
    return
  }

  setTiltFromPointer(event.currentTarget, event.clientX, event.clientY)
}

const handlePointerLeave: PointerEventHandler<HTMLElement> = (event) => {
  resetTilt(event.currentTarget)
}

export const tiltHandlers = {
  onPointerMove: handlePointerMove,
  onPointerLeave: handlePointerLeave,
  onPointerCancel: handlePointerLeave,
}
```

## Step 2: Guard Conditions

The effect is controlled carefully to avoid unwanted behaviour.

### Guards used

1. **Mouse only**
   - Touch and pen inputs are ignored
   - Guard:

```ts
if (event.pointerType && event.pointerType !== "mouse") {
  return
}
```

2. **Reset on exit**
   - When the pointer leaves or is cancelled, the card returns to neutral

3. **Max tilt clamp**
   - Rotation is capped by `MAX_TILT_DEG`
   - This keeps the motion subtle and polished

## Step 3: Attach It To A Component

To use the effect, import `tiltHandlers` and spread it onto the element.

### Example

```tsx
<section className={styles.card} {...tiltHandlers}>
```

Because pointer events are used, the component should be a client component:

```tsx
"use client"
```

## Step 4: Add The CSS

The target class needs CSS variables and a transform driven by those variables.

### Example pattern

```css
.card {
  --tilt-x: 0deg;
  --tilt-y: 0deg;
  transform: perspective(1100px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y));
  transform-style: preserve-3d;
  will-change: transform;
  transition: transform 0.15s ease-out;
}
```

### Why this works

- `perspective(1100px)` creates depth
- `rotateX` and `rotateY` respond to cursor movement
- `transition` smooths the motion
- `will-change` helps browser rendering performance

## Step 5: Reduced Motion Fallback

Accessibility support is included with a reduced-motion rule.

```css
@media (prefers-reduced-motion: reduce) {
  .card {
    transform: none;
    transition: none;
  }
}
```

This ensures the effect does not force motion on users who prefer less animation.

## Step 6: Current Usage In This Project

At the moment, the effect is used on:

- the main detail card
- the homepage note card

It is intentionally **not** applied to every button or list item so the UI stays calm and premium.

## Step 7: Reuse Checklist

If you want to add tilt to another element, follow this sequence:

1. Make the component client-side if it is not already
2. Import `tiltHandlers` from `app/lib/tilt.ts`
3. Add `...tiltHandlers` to the target element
4. Add the CSS variables and transform styling to the target class
5. Add the reduced-motion rule
6. Keep the effect subtle and use it only on important surfaces

## Recommended Use Cases

Good places to use this effect:

- hero cards
- featured panels
- homepage note cards
- detail cards

Avoid using it on:

- dense lists
- very small buttons
- every interactive element on the page

## Notes

- The tilt currently leans away from the cursor
- If needed, the direction can be reversed by changing the `rotateX` and `rotateY` formulas in `app/lib/tilt.ts`
- If the effect ever feels too strong or too weak, adjust `MAX_TILT_DEG`

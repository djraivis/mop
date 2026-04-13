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

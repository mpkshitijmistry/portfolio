function updateTouchPress(event) {
  if (event.pointerType === 'touch') {
    event.currentTarget.toggleAttribute('data-touch-press', event.type === 'pointerdown')
  }
}

export const touchFeedback = {
  onPointerDown: updateTouchPress,
  onPointerUp: updateTouchPress,
  onPointerCancel: updateTouchPress,
  onLostPointerCapture: updateTouchPress,
}

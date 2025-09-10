import { useEffect, useRef } from 'react'

export const useTouchGestures = (onPinch, onPan, onTap) => {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    let startDistance = 0
    let startScale = 1
    let startX = 0
    let startY = 0
    let isPanning = false

    const handleTouchStart = (e) => {
      if (e.touches.length === 2) {
        // Pinch start
        const dx = e.touches[0].clientX - e.touches[1].clientX
        const dy = e.touches[0].clientY - e.touches[1].clientY
        startDistance = Math.sqrt(dx * dx + dy * dy)
        startScale = containerRef.current.style.transform ? 
          parseFloat(containerRef.current.style.transform.match(/scale\((.*?)\)/)[1]) : 1
      } else if (e.touches.length === 1) {
        // Pan start
        startX = e.touches[0].clientX
        startY = e.touches[0].clientY
        isPanning = true
      }
    }

    const handleTouchMove = (e) => {
      e.preventDefault()
      
      if (e.touches.length === 2 && onPinch) {
        // Pinch zoom
        const dx = e.touches[0].clientX - e.touches[1].clientX
        const dy = e.touches[0].clientY - e.touches[1].clientY
        const distance = Math.sqrt(dx * dx + dy * dy)
        const scale = startScale * (distance / startDistance)
        onPinch(scale)
      } else if (e.touches.length === 1 && isPanning && onPan) {
        // Pan
        const deltaX = e.touches[0].clientX - startX
        const deltaY = e.touches[0].clientY - startY
        onPan(deltaX, deltaY)
      }
    }

    const handleTouchEnd = (e) => {
      if (e.touches.length === 0 && !isPanning) {
        // Tap
        if (onTap) onTap()
      }
      isPanning = false
    }

    const element = containerRef.current
    element.addEventListener('touchstart', handleTouchStart, { passive: false })
    element.addEventListener('touchmove', handleTouchMove, { passive: false })
    element.addEventListener('touchend', handleTouchEnd)

    return () => {
      element.removeEventListener('touchstart', handleTouchStart)
      element.removeEventListener('touchmove', handleTouchMove)
      element.removeEventListener('touchend', handleTouchEnd)
    }
  }, [onPinch, onPan, onTap])

  return containerRef
}
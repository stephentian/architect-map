import React, { useEffect, useRef } from 'react'
import Whiteboard from '../canvas/Whiteboard'
import CanvasControls from '../canvas/CanvasControls'

const CanvasArea = () => {
  const containerRef = useRef(null)

  // 处理画布区域的键盘事件
  useEffect(() => {
    const handleKeyDown = (e) => {
      // 添加快捷键支持
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'z':
            // 撤销
            e.preventDefault()
            break
          case 'y':
            // 重做
            e.preventDefault()
            break
          default:
            break
        }
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('keydown', handleKeyDown)
      container.focus()
    }

    return () => {
      if (container) {
        container.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className="w-full h-full relative outline-none bg-gray-100"
      style={{ width: '100%', height: '100%' }}
      tabIndex={0}
    >
      <Whiteboard />
      <CanvasControls />
    </div>
  )
}

export default CanvasArea
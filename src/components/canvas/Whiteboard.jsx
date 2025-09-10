import React, { useEffect, useRef } from 'react'
import { fabric } from 'fabric'
import useCanvasStore from '../../stores/canvasStore'
import useUIStore from '../../stores/uiStore'
import { useTouchGestures } from '../../hooks/useTouchGestures'

const Whiteboard = () => {
  const canvasRef = useRef(null)
  const fabricCanvasRef = useRef(null)
  const containerRef = useRef(null)
  const { currentTool, setCanvas } = useCanvasStore()
  const { setEditingMermaid } = useUIStore()
  
  // 初始化Fabric.js画布
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return

    const canvas = new fabric.Canvas(canvasRef.current, {
      isDrawingMode: false,
      selection: true,
      backgroundColor: '#f3f4f6'
    })

    fabricCanvasRef.current = canvas
    setCanvas(canvas)

    // 设置初始视图
    const resizeCanvas = () => {
      if (!containerRef.current || !fabricCanvasRef.current) return;
      
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      
      fabricCanvasRef.current.setDimensions({
        width: width,
        height: height
      })
      
      // 强制更新canvas-container的样式
      const canvasContainer = canvasRef.current.closest('.canvas-container')
      if (canvasContainer) {
        canvasContainer.style.width = `${width}px`
        canvasContainer.style.height = `${height}px`
      }
      
      fabricCanvasRef.current.renderAll()
    }

    // 初始设置尺寸
    setTimeout(resizeCanvas, 0)

    // 处理窗口大小变化
    window.addEventListener('resize', resizeCanvas)
    
    // 使用ResizeObserver监听容器尺寸变化
    let resizeObserver;
    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver(resizeCanvas)
      resizeObserver.observe(containerRef.current)
    }
    
    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose()
      }
    }
  }, [setCanvas])

  // 处理工具变化
  useEffect(() => {
    if (!fabricCanvasRef.current) return

    const canvas = fabricCanvasRef.current
    
    switch (currentTool) {
      case 'select':
        canvas.isDrawingMode = false
        canvas.selection = true
        canvas.defaultCursor = 'default'
        break
      case 'rectangle':
        canvas.isDrawingMode = false
        canvas.selection = false
        canvas.defaultCursor = 'crosshair'
        break
      case 'circle':
        canvas.isDrawingMode = false
        canvas.selection = false
        canvas.defaultCursor = 'crosshair'
        break
      case 'line':
        canvas.isDrawingMode = false
        canvas.selection = false
        canvas.defaultCursor = 'crosshair'
        break
      case 'text':
        canvas.isDrawingMode = false
        canvas.selection = false
        canvas.defaultCursor = 'text'
        break
      case 'mermaid':
        setEditingMermaid(true)
        break
      default:
        canvas.isDrawingMode = false
        canvas.selection = true
        canvas.defaultCursor = 'default'
    }
  }, [currentTool, setEditingMermaid])

  // 处理画布点击事件
  const handleCanvasClick = (e) => {
    if (!fabricCanvasRef.current) return
    
    const canvas = fabricCanvasRef.current
    // 正确获取Fabric画布上的点击位置
    const pointer = canvas.getPointer(e)
    
    switch (currentTool) {
      case 'rectangle':
        const rect = new fabric.Rect({
          left: pointer.x,
          top: pointer.y,
          fill: '#3b82f6',
          width: 100,
          height: 80,
          rx: 5,
          ry: 5
        })
        canvas.add(rect)
        break
        
      case 'circle':
        const circle = new fabric.Circle({
          left: pointer.x,
          top: pointer.y,
          fill: '#ef4444',
          radius: 50
        })
        canvas.add(circle)
        break
        
      case 'text':
        const text = new fabric.Textbox('双击编辑文本', {
          left: pointer.x,
          top: pointer.y,
          width: 200,
          fontSize: 16,
          fill: '#000000'
        })
        canvas.add(text)
        break
        
      default:
        break
    }
  }

  // 处理触摸手势
  const handlePinch = (scale) => {
    if (!fabricCanvasRef.current) return
    // 实现双指缩放
    fabricCanvasRef.current.setZoom(scale)
  }

  const handlePan = (deltaX, deltaY) => {
    if (!fabricCanvasRef.current) return
    // 实现单指拖动
    const canvas = fabricCanvasRef.current
    const viewport = canvas.viewportTransform
    viewport[4] += deltaX
    viewport[5] += deltaY
    canvas.setViewportTransform(viewport)
  }

  const touchContainerRef = useTouchGestures(handlePinch, handlePan, null)

  return (
    <div 
      ref={(node) => {
        containerRef.current = node
        if (touchContainerRef.current) {
          touchContainerRef.current = node
        }
      }}
      className="w-full h-full relative"
      style={{ width: '100%', height: '100%' }}
      onClick={handleCanvasClick}
    >
      <canvas 
        ref={canvasRef} 
        style={{ 
          width: '100%', 
          height: '100%',
          display: 'block'
        }} 
      />
    </div>
  )
}

export default Whiteboard
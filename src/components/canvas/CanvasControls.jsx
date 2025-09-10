import React from 'react'
import useCanvasStore from '../../stores/canvasStore'

const CanvasControls = () => {
  const { canvas } = useCanvasStore()

  const handleZoomIn = () => {
    if (canvas) {
      const zoom = canvas.getZoom()
      canvas.zoomToPoint({ x: canvas.width / 2, y: canvas.height / 2 }, zoom * 1.1)
    }
  }

  const handleZoomOut = () => {
    if (canvas) {
      const zoom = canvas.getZoom()
      canvas.zoomToPoint({ x: canvas.width / 2, y: canvas.height / 2 }, zoom * 0.9)
    }
  }

  const handleResetView = () => {
    if (canvas) {
      canvas.setViewportTransform([1, 0, 0, 1, 0, 0])
      canvas.setZoom(1)
    }
  }

  return (
    <div className="absolute bottom-4 right-4 flex space-x-2 bg-white rounded-lg shadow-lg p-2">
      <button 
        onClick={handleZoomIn}
        className="p-2 rounded hover:bg-gray-100"
        title="放大"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
      
      <button 
        onClick={handleZoomOut}
        className="p-2 rounded hover:bg-gray-100"
        title="缩小"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
        </svg>
      </button>
      
      <button 
        onClick={handleResetView}
        className="p-2 rounded hover:bg-gray-100"
        title="重置视图"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>
  )
}

export default CanvasControls
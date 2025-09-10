import React from 'react'
import useCanvasStore from '../../stores/canvasStore'

const tools = [
  { id: 'select', name: '选择', icon: 'cursor-pointer' },
  { id: 'rectangle', name: '矩形', icon: 'rectangle' },
  { id: 'circle', name: '圆形', icon: 'circle' },
  { id: 'line', name: '直线', icon: 'line' },
  { id: 'text', name: '文本', icon: 'text' },
]

const MobileToolbar = () => {
  const { currentTool, setCurrentTool } = useCanvasStore()

  return (
    <div className="flex h-full items-center justify-around">
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => setCurrentTool(tool.id)}
          className={`flex flex-col items-center justify-center p-1 rounded-lg ${
            currentTool === tool.id 
              ? 'bg-blue-500 text-white' 
              : 'text-gray-300'
          }`}
        >
          <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
            <span className="text-xs">{tool.icon.charAt(0).toUpperCase()}</span>
          </div>
          <span className="text-xs mt-1">{tool.name}</span>
        </button>
      ))}
    </div>
  )
}

export default MobileToolbar
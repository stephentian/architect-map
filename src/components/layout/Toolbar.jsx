import React from 'react'
import useCanvasStore from '../../stores/canvasStore'
import { useResponsive } from '../../hooks/useResponsive'

const tools = [
  { id: 'select', name: '选择', icon: 'cursor-pointer' },
  { id: 'rectangle', name: '矩形', icon: 'rectangle' },
  { id: 'circle', name: '圆形', icon: 'circle' },
  { id: 'line', name: '直线', icon: 'line' },
  { id: 'arrow', name: '箭头', icon: 'arrow' },
  { id: 'text', name: '文本', icon: 'text' },
  { id: 'mermaid', name: '流程图', icon: 'mermaid' },
]

const Toolbar = () => {
  const { currentTool, setCurrentTool } = useCanvasStore()
  const { deviceType } = useResponsive()

  return (
    <div className="flex flex-col space-y-2">
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => setCurrentTool(tool.id)}
          className={`p-2 rounded-lg flex flex-col items-center justify-center ${
            currentTool === tool.id 
              ? 'bg-blue-500 text-white' 
              : 'text-gray-300 hover:bg-gray-700 hover:text-white'
          }`}
          title={tool.name}
        >
          <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
            <span className="text-xs">{tool.icon.charAt(0).toUpperCase()}</span>
          </div>
          {deviceType !== 'mobile' && (
            <span className="text-xs mt-1">{tool.name}</span>
          )}
        </button>
      ))}
    </div>
  )
}

export default Toolbar
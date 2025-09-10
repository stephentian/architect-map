import React from 'react'
import useCanvasStore from '../../stores/canvasStore'
import MermaidEditor from '../mermaid/MermaidEditor'

const PropertyPanel = () => {
  const { currentTool, mermaidCode, setMermaidCode } = useCanvasStore()

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold">属性面板</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {currentTool === 'mermaid' ? (
          <MermaidEditor />
        ) : (
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">对象属性</h3>
              <p className="text-gray-500 text-sm">
                选择一个对象来编辑其属性
              </p>
            </div>
            
            <div>
              <h3 className="font-medium mb-2">样式</h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm text-gray-600">填充颜色</label>
                  <input 
                    type="color" 
                    className="w-full h-8 border rounded"
                    defaultValue="#3b82f6"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600">边框颜色</label>
                  <input 
                    type="color" 
                    className="w-full h-8 border rounded"
                    defaultValue="#000000"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PropertyPanel
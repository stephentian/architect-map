import React from 'react'
import Toolbar from './Toolbar'
import CanvasArea from './CanvasArea'
import PropertyPanel from './PropertyPanel'
import useUIStore from '../../stores/uiStore'

const TabletLayout = () => {
  const { isPropertyPanelOpen } = useUIStore()

  return (
    <div className="flex h-screen w-screen relative">
      {/* 左侧工具栏 - 悬浮在画布上 */}
      <div className="absolute left-0 top-0 h-full w-14 bg-gray-800 bg-opacity-80 flex flex-col items-center py-3 space-y-4 z-10">
        <Toolbar />
      </div>
      
      {/* 中间画布区域 - 占满整个页面 */}
      <div className="flex-1 h-full">
        <CanvasArea />
      </div>
      
      {/* 右侧属性面板 - 悬浮在画布上 */}
      {isPropertyPanelOpen && (
        <div className="absolute right-0 top-0 h-full w-56 bg-white bg-opacity-90 border-l border-gray-200 z-10">
          <PropertyPanel />
        </div>
      )}
    </div>
  )
}

export default TabletLayout
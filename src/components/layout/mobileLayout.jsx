import React from 'react'
import MobileToolbar from '../mobile/MobileToolbar'
import CanvasArea from './CanvasArea'
import MobileMenu from '../mobile/MobileMenu'
import useUIStore from '../../stores/uiStore'

const MobileLayout = () => {
  const { isMobileMenuOpen } = useUIStore()

  return (
    <div className="flex flex-col h-screen w-screen relative">
      {/* 顶部状态栏 - 悬浮在画布上 */}
      <div className="absolute top-0 left-0 right-0 h-10 bg-gray-800 bg-opacity-90 flex items-center justify-between px-4 z-10">
        <div className="text-white font-semibold">Whiteboard</div>
        <button 
          onClick={() => useUIStore.getState().setMobileMenuOpen(true)}
          className="text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
      
      {/* 画布区域 - 占满整个页面 */}
      <div className="flex-1 h-full">
        <CanvasArea />
      </div>
      
      {/* 底部工具栏 - 悬浮在画布上 */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gray-800 bg-opacity-90 z-10">
        <MobileToolbar />
      </div>
      
      {/* 移动端菜单 */}
      {isMobileMenuOpen && <MobileMenu />}
    </div>
  )
}

export default MobileLayout
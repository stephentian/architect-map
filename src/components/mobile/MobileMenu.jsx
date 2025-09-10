import React from 'react'
import useUIStore from '../../stores/uiStore'

const MobileMenu = () => {
  const { setMobileMenuOpen } = useUIStore()

  const menuItems = [
    { id: 'save', name: '保存', icon: 'save' },
    { id: 'load', name: '加载', icon: 'load' },
    { id: 'export', name: '导出', icon: 'export' },
    { id: 'settings', name: '设置', icon: 'settings' },
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex">
      <div className="ml-auto h-full w-64 bg-white">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold">菜单</h2>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="text-gray-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className="w-full flex items-center p-3 text-left hover:bg-gray-100 rounded-lg"
            >
              <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center mr-3">
                <span className="text-xs">{item.icon.charAt(0).toUpperCase()}</span>
              </div>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
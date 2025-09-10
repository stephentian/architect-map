// 响应式工具函数
export const getDeviceType = () => {
  const width = window.innerWidth
  if (width >= 1024) return 'desktop'
  if (width >= 768) return 'tablet'
  return 'mobile'
}

export const isPortrait = () => {
  return window.innerHeight > window.innerWidth
}

export const isLandscape = () => {
  return window.innerWidth > window.innerHeight
}

// 根据设备类型调整元素大小
export const adjustForDevice = (desktopSize, tabletSize, mobileSize) => {
  const device = getDeviceType()
  switch (device) {
    case 'mobile':
      return mobileSize
    case 'tablet':
      return tabletSize
    default:
      return desktopSize
  }
}
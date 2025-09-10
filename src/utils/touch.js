// 触摸相关工具函数

// 计算两点间距离
export const getDistance = (touch1, touch2) => {
  const dx = touch1.clientX - touch2.clientX
  const dy = touch1.clientY - touch2.clientY
  return Math.sqrt(dx * dx + dy * dy)
}

// 计算中心点
export const getCenter = (touch1, touch2) => {
  return {
    x: (touch1.clientX + touch2.clientX) / 2,
    y: (touch1.clientY + touch2.clientY) / 2
  }
}

// 检测是否为双指操作
export const isTwoFingerGesture = (touches) => {
  return touches.length === 2
}

// 检测是否为单指操作
export const isSingleFingerGesture = (touches) => {
  return touches.length === 1
}
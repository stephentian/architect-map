import { useMediaQuery } from 'react-responsive'

export const useResponsive = () => {
  const isDesktop = useMediaQuery({ minWidth: 1024 })
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 })
  const isMobile = useMediaQuery({ maxWidth: 767 })
  
  const isPortrait = useMediaQuery({ query: '(orientation: portrait)' })
  const isLandscape = useMediaQuery({ query: '(orientation: landscape)' })
  
  return {
    isDesktop,
    isTablet,
    isMobile,
    isPortrait,
    isLandscape,
    deviceType: isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile'
  }
}
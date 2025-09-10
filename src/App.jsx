import { useMediaQuery } from 'react-responsive'
import DesktopLayout from './components/layout/DesktopLayout'
import TabletLayout from './components/layout/TabletLayout'
import MobileLayout from './components/layout/MobileLayout'

function App() {
  const isDesktop = useMediaQuery({ minWidth: 1024 })
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 })
  const isMobile = useMediaQuery({ maxWidth: 767 })

  if (isDesktop) return <DesktopLayout />
  if (isTablet) return <TabletLayout />
  if (isMobile) return <MobileLayout />
  
  return <DesktopLayout />
}

export default App
'use client'

import { useEffect } from 'react'
import { useOneOSStore } from '@/store/oneosStore'

interface OneOSProvidersProps {
  children: React.ReactNode
}

export function OneOSProviders({ children }: OneOSProvidersProps) {
  const { updateMetrics, initializeSovereign } = useOneOSStore()

  useEffect(() => {
    // Update system metrics every 5 seconds
    const metricsInterval = setInterval(() => {
      updateMetrics()
    }, 5000)

    // Keyboard shortcuts
    const handleKeydown = (e: KeyboardEvent) => {
      const { toggleSovereign, openApp } = useOneOSStore.getState()
      
      if (e.metaKey || e.ctrlKey) {
        switch (e.key) {
          case ' ':
            e.preventDefault()
            toggleSovereign()
            break
          case 'a':
            e.preventDefault()
            openApp({ 
              id: 'launcher', 
              title: 'App Launcher', 
              type: 'launcher', 
              governed: true 
            })
            break
          case 't':
            e.preventDefault()
            openApp({
              id: 'terminal',
              title: 'Terminal',
              type: 'native',
              governed: true
            })
            break
        }
      }
    }

    document.addEventListener('keydown', handleKeydown)

    // Cleanup
    return () => {
      clearInterval(metricsInterval)
      document.removeEventListener('keydown', handleKeydown)
    }
  }, [updateMetrics])

  return (
    <div className="w-full h-screen overflow-hidden">
      {children}
    </div>
  )
}

export { OneOSProviders as TerraNovaProviders }
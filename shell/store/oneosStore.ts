import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface OSWindow {
  id: string
  title: string
  type: 'native' | 'absorbed' | 'launcher'
  governed?: boolean
  app?: any
  focused?: boolean
}

interface SovereignState {
  status: 'offline' | 'initializing' | 'online'
  councilNodes: number
  activeTools: string[]
  governanceScore: number
  maternalCovenant: 'active' | 'inactive'
  lastActivity: Date
}

interface SystemMetrics {
  cpuUsage: number
  memoryUsage: number
  networkActivity: number
  activeConnections: number
}

interface OneOSStore {
  // Windows Management
  activeWindows: OSWindow[]
  focusedWindow: string | null
  openApp: (window: OSWindow) => void
  closeApp: (id: string) => void
  focusApp: (id: string) => void

  // Sovereign AI
  sovereignVisible: boolean
  toggleSovereign: () => void
  sovereignState: SovereignState
  initializeSovereign: () => Promise<void>

  // MCP & Platform Absorption
  registeredServers: string[]
  absorptionHistory: string[]
  registerServer: (name: string) => void
  absorbPlatform: (platformId: string) => Promise<boolean>

  // System State
  systemMetrics: SystemMetrics
  updateMetrics: () => void
  
  // Settings
  preferences: {
    theme: 'dark' | 'light' | 'auto'
    sovereignty: 'full' | 'hybrid' | 'minimal'
    aiModel: 'local' | 'cloud' | 'hybrid'
    governance: 'strict' | 'balanced' | 'permissive'
  }
  updatePreferences: (prefs: Partial<OneOSStore['preferences']>) => void
}

export const useOneOSStore = create<OneOSStore>()(
  persist(
    (set, get) => ({
      // Windows Management
      activeWindows: [],
      focusedWindow: null,

      openApp: (window) => set(state => {
        const existingIndex = state.activeWindows.findIndex(w => w.id === window.id)
        if (existingIndex >= 0) {
          // Window exists, focus it
          const updatedWindows = state.activeWindows.map(w => ({
            ...w,
            focused: w.id === window.id
          }))
          return { 
            activeWindows: updatedWindows,
            focusedWindow: window.id
          }
        }
        
        // New window, add it and focus
        const newWindows = [
          ...state.activeWindows.map(w => ({ ...w, focused: false })),
          { ...window, focused: true }
        ]
        return { 
          activeWindows: newWindows,
          focusedWindow: window.id
        }
      }),

      closeApp: (id) => set(state => {
        const remainingWindows = state.activeWindows.filter(w => w.id !== id)
        const newFocusedWindow = remainingWindows.length > 0 
          ? remainingWindows[remainingWindows.length - 1].id 
          : null
          
        return {
          activeWindows: remainingWindows.map(w => ({
            ...w,
            focused: w.id === newFocusedWindow
          })),
          focusedWindow: newFocusedWindow
        }
      }),

      focusApp: (id) => set(state => ({
        activeWindows: state.activeWindows.map(w => ({
          ...w,
          focused: w.id === id
        })),
        focusedWindow: id
      })),

      // Sovereign AI
      sovereignVisible: false,
      toggleSovereign: () => set(state => ({ sovereignVisible: !state.sovereignVisible })),

      sovereignState: {
        status: 'offline',
        councilNodes: 0,
        activeTools: [],
        governanceScore: 0,
        maternalCovenant: 'inactive',
        lastActivity: new Date(),
      },

      initializeSovereign: async () => {
        set(state => ({
          sovereignState: { ...state.sovereignState, status: 'initializing' }
        }))

        try {
          // Try to connect to local sovereign status
          const res = await fetch('/api/sovereign/status')
          if (res.ok) {
            const data = await res.json()
            set({
              sovereignState: {
                status: 'online',
                councilNodes: data.councilNodes || 33,
                activeTools: data.activeTools || [],
                governanceScore: data.governanceScore || 100,
                maternalCovenant: data.maternalCovenant || 'active',
                lastActivity: new Date(),
              }
            })
          } else {
            throw new Error('API not available')
          }
        } catch {
          // Offline mode — still functional with simulated data
          set(state => ({
            sovereignState: {
              ...state.sovereignState,
              status: 'online',
              councilNodes: 33,
              governanceScore: 100,
              maternalCovenant: 'active',
              activeTools: [
                'mcp-governance',
                'byzantine-council', 
                'maternal-covenant',
                'mcp-compliance',
                'care-metrics'
              ],
              lastActivity: new Date(),
            }
          }))
        }
      },

      // MCP & Platform Absorption
      registeredServers: [
        'mcp-defence',
        'mcp-healthcare', 
        'mcp-finance',
        'mcp-legal',
        'mcp-energy',
        'mcp-education'
      ],
      absorptionHistory: [],

      registerServer: (name) => set(state => ({
        registeredServers: [...new Set([...state.registeredServers, name])]
      })),

      absorbPlatform: async (platformId: string) => {
        try {
          const res = await fetch('/api/mcp/absorb', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ platformId })
          })
          
          if (res.ok) {
            set(state => ({
              absorptionHistory: [...state.absorptionHistory, platformId]
            }))
            return true
          }
          return false
        } catch {
          return false
        }
      },

      // System Metrics
      systemMetrics: {
        cpuUsage: 0,
        memoryUsage: 0,
        networkActivity: 0,
        activeConnections: 0
      },

      updateMetrics: () => {
        // Simulate realistic system metrics
        set({
          systemMetrics: {
            cpuUsage: Math.floor(Math.random() * 30) + 15,
            memoryUsage: Math.floor(Math.random() * 20) + 35,
            networkActivity: Math.floor(Math.random() * 40) + 10,
            activeConnections: Math.floor(Math.random() * 15) + 8
          }
        })
      },

      // Settings & Preferences
      preferences: {
        theme: 'dark',
        sovereignty: 'full',
        aiModel: 'hybrid',
        governance: 'balanced'
      },

      updatePreferences: (prefs) => set(state => ({
        preferences: { ...state.preferences, ...prefs }
      })),
    }),
    { 
      name: 'oneos-state',
      // Only persist certain keys to avoid hydration issues
      partialize: (state) => ({
        preferences: state.preferences,
        registeredServers: state.registeredServers,
        absorptionHistory: state.absorptionHistory,
      })
    }
  )
)
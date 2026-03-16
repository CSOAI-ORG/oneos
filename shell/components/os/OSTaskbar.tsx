'use client'

import { Brain, Grid3X3, Bell, Shield, Wifi, Battery, Clock, Terminal, Settings, Globe } from 'lucide-react'
import { useOneOSStore } from '@/store/oneosStore'
import { useEffect, useState } from 'react'

export function OSTaskbar() {
  const { toggleSovereign, sovereignVisible, activeWindows, openApp } = useOneOSStore()
  const [time, setTime] = useState('')
  const [systemStatus, setSystemStatus] = useState({ 
    council: 33, 
    governance: 'ACTIVE', 
    absorption: 36,
    territory: 'SECURED'
  })

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit', 
      minute: '2-digit'
    }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    // Update system status periodically
    const checkStatus = async () => {
      try {
        const res = await fetch('/api/sovereign/status')
        const data = await res.json()
        setSystemStatus({
          council: data.councilNodes || 33,
          governance: data.maternalCovenant === 'active' ? 'ACTIVE' : 'OFFLINE',
          absorption: data.activeServers || 36,
          territory: data.sovereignMode === 'offline' ? 'OFFLINE' : 'SECURED'
        })
      } catch {
        // Offline mode - keep showing last known state
      }
    }
    checkStatus()
    const id = setInterval(checkStatus, 10000) // Check every 10s
    return () => clearInterval(id)
  }, [])

  return (
    <div className="h-12 bg-gradient-to-r from-[#0a0a0a] to-[#0d0d0d] border-b border-[#1a1a1a] flex items-center px-4 gap-3 z-50 backdrop-blur-sm">
      {/* Terranova Logo */}
      <button 
        className="font-black text-sm tracking-tighter mr-3 hover:text-[#00ff88] transition-colors flex items-center gap-2"
        onClick={() => openApp({ id: 'launcher', title: 'Territory Launcher', type: 'launcher', governed: true })}
      >
        <Globe size={16} className="text-[#00ff88]" />
        TERRA<span className="text-[#00ff88]">NOVA</span>
      </button>

      {/* Quick action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => openApp({ id: 'launcher', title: 'Territory Launcher', type: 'launcher', governed: true })}
          className="p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          title="Territory Launcher"
        >
          <Grid3X3 size={16} className="text-[#666] group-hover:text-white" />
        </button>
        
        <button
          onClick={() => openApp({ id: 'terminal', title: 'Territory Console', type: 'native', governed: true })}
          className="p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          title="Territory Console"
        >
          <Terminal size={16} className="text-[#666] group-hover:text-white" />
        </button>

        <button
          onClick={() => openApp({ id: 'settings', title: 'Territory Settings', type: 'native', governed: true })}
          className="p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          title="Territory Settings"
        >
          <Settings size={16} className="text-[#666] group-hover:text-white" />
        </button>
      </div>

      {/* Active windows */}
      <div className="flex gap-2 flex-1 overflow-hidden ml-4">
        {activeWindows.map(w => (
          <button
            key={w.id}
            className="px-4 py-2 rounded-lg text-xs bg-[#1a1a1a] text-[#999] hover:text-white
                     border border-[#222] truncate max-w-[160px] transition-all hover:border-[#333]"
            onClick={() => openApp(w)}
          >
            {w.title}
          </button>
        ))}
      </div>

      {/* System status indicators */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Territory Status */}
        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[10px] font-bold ${
          systemStatus.territory === 'SECURED'
            ? 'bg-[#00ff8810] border-[#00ff8830] text-[#00ff88]'
            : 'bg-[#ff441010] border-[#ff441030] text-[#ff4444]'
        }`}>
          <Globe size={10} />
          {systemStatus.territory}
        </div>

        {/* Byzantine Council status */}
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#1a1a1a] border border-[#222]">
          <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
          <span className="text-[10px] text-[#00ff88] font-mono">{systemStatus.council}</span>
        </div>

        {/* Governance status */}
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold tracking-wider
          ${systemStatus.governance === 'ACTIVE' 
            ? 'bg-[#00ff8810] border border-[#00ff8830] text-[#00ff88]' 
            : 'bg-[#ff441010] border border-[#ff441030] text-[#ff4444]'
          }`}>
          <Shield size={11} />
          {systemStatus.governance}
        </div>

        {/* MCP Absorption status */}
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#1a1a1a] border border-[#222]">
          <span className="text-[10px] text-[#666]">MCP</span>
          <span className="text-[10px] text-[#00ff88] font-mono">{systemStatus.absorption}</span>
        </div>

        {/* Terranova-Sovereign toggle */}
        <button
          onClick={toggleSovereign}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-[11px] font-bold transition-all
            ${sovereignVisible
              ? 'bg-[#00ff88] text-black sovereign-pulse'
              : 'bg-[#1a1a1a] text-[#666] border border-[#222] hover:text-white hover:border-[#333]'
            }`}
        >
          <Brain size={12} />
          TERRANOVA-SOVEREIGN
        </button>

        {/* Time */}
        <span className="text-[11px] font-mono text-[#444] min-w-[50px] text-right">
          {time}
        </span>
      </div>
    </div>
  )
}
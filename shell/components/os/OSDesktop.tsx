'use client'

import { useState } from 'react'
import { OSTaskbar } from './OSTaskbar'
import { OSWindowManager } from './OSWindowManager'
import { SovereignAIPanel } from './SovereignAIPanel'
import { OSNotificationRail } from './OSNotificationRail'
import { useOneOSStore } from '@/store/oneosStore'

export function OSDesktop() {
  const { activeWindows, sovereignVisible, toggleSovereign } = useOneOSStore()

  return (
    <div className="fixed inset-0 flex flex-col bg-gradient-to-br from-[#080808] to-[#0a0a0a] overflow-hidden">
      {/* Top taskbar */}
      <OSTaskbar />

      {/* Main workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Window manager — absorbed apps live here */}
        <div className="flex-1 relative overflow-hidden">
          <OSWindowManager windows={activeWindows} />
        </div>

        {/* Sovereign AI panel — slides in from right */}
        <SovereignAIPanel visible={sovereignVisible} />

        {/* Notification/status rail */}
        <OSNotificationRail />
      </div>

      {/* Keyboard shortcuts overlay */}
      <div className="fixed bottom-4 right-4 text-[9px] text-[#333] font-mono">
        <div>⌘+Space: Sovereign AI</div>
        <div>⌘+A: App Launcher</div>
      </div>
    </div>
  )
}
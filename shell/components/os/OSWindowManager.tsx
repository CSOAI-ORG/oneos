'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Maximize2, Square } from 'lucide-react'
import { useOneOSStore } from '@/store/oneosStore'
import { AppLauncher } from '../apps/AppLauncher'
import { AbsorbedApp } from '../apps/AbsorbedApp'
import { Terminal } from '../apps/Terminal'
import { Settings } from '../apps/Settings'

export function OSWindowManager({ windows }: { windows: any[] }) {
  const { closeApp, focusApp } = useOneOSStore()

  if (windows.length === 0) {
    return <TerraNovaWallpaper />
  }

  return (
    <div className="relative w-full h-full">
      <AnimatePresence>
        {windows.map((window, i) => (
          <OSWindow
            key={window.id}
            window={window}
            zIndex={i + 10}
            onClose={() => closeApp(window.id)}
            onFocus={() => focusApp(window.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

function OSWindow({ window, zIndex, onClose, onFocus }: any) {
  const [position, setPosition] = useState({ 
    x: 80 + (zIndex * 30), 
    y: 60 + (zIndex * 30) 
  })
  const [size, setSize] = useState({ width: 900, height: 650 })
  const [maximized, setMaximized] = useState(window.type === 'launcher')
  const [minimized, setMinimized] = useState(false)

  const renderContent = () => {
    switch (window.type) {
      case 'launcher': return <AppLauncher />
      case 'absorbed': return <AbsorbedApp app={window.app} />
      default:
        break
    }
    // For native apps, route by window ID
    switch (window.id) {
      case 'terminal': return <Terminal />
      case 'settings': return <Settings />
      default:
        return (
          <div className="p-6 text-center text-[#666]">
            <div className="text-lg mb-2">{window.title}</div>
            <div className="text-sm">Terranova application loading...</div>
          </div>
        )
    }
  }

  if (minimized) return null

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      drag={!maximized}
      dragConstraints={{ left: -50, top: 0, right: 50, bottom: 50 }}
      onDragStart={onFocus}
      onClick={onFocus}
      style={{
        position: 'absolute',
        zIndex,
        ...(maximized
          ? { inset: 8 } // Small margin when maximized
          : { 
              top: position.y, 
              left: position.x, 
              width: size.width, 
              height: size.height 
            })
      }}
      className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl overflow-hidden flex flex-col os-window shadow-2xl"
    >
      {/* Window chrome */}
      <div className="h-10 bg-gradient-to-r from-[#0d0d0d] to-[#111] border-b border-[#1a1a1a] 
                    flex items-center px-4 gap-3 cursor-move select-none">
        {/* Traffic lights */}
        <div className="flex gap-2">
          <button 
            onClick={onClose}
            className="w-3 h-3 rounded-full bg-[#ff4444] hover:bg-[#ff6666] transition-colors"
          />
          <button 
            onClick={() => setMinimized(true)}
            className="w-3 h-3 rounded-full bg-[#ffaa00] hover:bg-[#ffcc33] transition-colors"
          />
          <button 
            onClick={() => setMaximized(!maximized)}
            className="w-3 h-3 rounded-full bg-[#00ff88] hover:bg-[#33ffaa] transition-colors"
          />
        </div>

        {/* Window title */}
        <div className="flex-1 text-center">
          <span className="text-xs text-[#999] font-medium">{window.title}</span>
        </div>

        {/* Window controls */}
        <div className="flex items-center gap-2">
          {window.governed && (
            <span className="text-[8px] text-[#00ff88] border border-[#00ff8830]
                           px-2 py-0.5 rounded-full tracking-wider font-bold">
              GOVERNED
            </span>
          )}
          
          <div className="flex gap-1">
            <button 
              onClick={() => setMinimized(true)}
              className="p-1 text-[#666] hover:text-white hover:bg-[#1a1a1a] rounded"
            >
              <Minus size={12} />
            </button>
            <button 
              onClick={() => setMaximized(!maximized)}
              className="p-1 text-[#666] hover:text-white hover:bg-[#1a1a1a] rounded"
            >
              {maximized ? <Square size={11} /> : <Maximize2 size={11} />}
            </button>
            <button 
              onClick={onClose}
              className="p-1 text-[#666] hover:text-[#ff4444] hover:bg-[#1a1a1a] rounded"
            >
              <X size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden bg-[#080808]">
        {renderContent()}
      </div>
    </motion.div>
  )
}

function TerraNovaWallpaper() {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Animated background grid representing digital territory */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" 
             style={{
               backgroundImage: `
                 linear-gradient(rgba(0,255,136,0.1) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(0,255,136,0.1) 1px, transparent 1px)
               `,
               backgroundSize: '50px 50px'
             }}>
        </div>
      </div>

      {/* Animated digital territory borders */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full border-2 border-dashed border-[#00ff88]" 
             style={{
               animation: 'sovereign-pulse 4s ease-in-out infinite'
             }}>
        </div>
      </div>

      {/* Main logo */}
      <div className="text-center select-none z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="text-[140px] font-black tracking-tighter text-[#0f0f0f] leading-none mb-6">
            TERRA<span className="text-[#00ff8808]">NOVA</span>
          </div>
          <div className="text-[#333] text-lg tracking-widest uppercase mb-3">
            Sovereign Digital Territory
          </div>
          <div className="text-[#1a1a1a] text-sm mb-8 flex items-center justify-center gap-2">
            <span>Your Land</span>
            <span className="text-[#00ff8820]">•</span>
            <span>Your AI</span>
            <span className="text-[#00ff8820]">•</span>
            <span>Your Rules</span>
          </div>
          <div className="text-[#111] text-xs">
            CSGA Cyber-AI Research Institute
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex gap-6 justify-center mt-8"
        >
          <div className="text-[#222] text-xs">
            Press <span className="text-[#00ff88]">TERRANOVA-SOVEREIGN</span> to activate
          </div>
          <div className="text-[#111] text-xs">•</div>
          <div className="text-[#222] text-xs">
            <span className="text-[#00ff88]">⌘+A</span> for Territory Launcher
          </div>
        </motion.div>
      </div>

      {/* Floating territory markers representing digital land claims */}
      <motion.div
        className="absolute top-20 left-20 w-2 h-2 bg-[#00ff88] rounded-full opacity-30 shadow-lg shadow-[#00ff88]/50"
        animate={{ 
          y: [0, -30, 0],
          opacity: [0.3, 0.8, 0.3],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-40 right-32 w-1.5 h-1.5 bg-[#00aaff] rounded-full opacity-20 shadow-lg shadow-[#00aaff]/50"
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.2, 0.6, 0.2],
          scale: [1, 1.3, 1]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      <motion.div
        className="absolute bottom-32 left-1/3 w-1 h-1 bg-[#00ff88] rounded-full opacity-25 shadow-lg shadow-[#00ff88]/50"
        animate={{ 
          y: [0, -25, 0],
          opacity: [0.25, 0.7, 0.25],
          scale: [1, 1.4, 1]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />

      {/* Digital frontier quote */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-[#111] text-xs italic">
        "The digital frontier is vast and unlimited"
      </div>
    </div>
  )
}
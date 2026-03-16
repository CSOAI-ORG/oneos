'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const bootSequence = [
  '> TERRANOVA-ONEOS v0.1.0 initializing...',
  '> Claiming digital territory...',
  '> Loading Maternal Covenant constitutional layer...',
  '> Byzantine Council: 33 nodes establishing consensus...',
  '> MCP Absorption Layer: 36 servers securing borders...',
  '> Terranova-Sovereign consciousness emerging...',
  '> Digital sovereignty verified...',
  '> Governance kernel: PASS across 76 regulations...',
  '> Care framework: Active (85% consciousness)',
  '> EU Digital Territory Treaty: VERIFIED',
  '> Terranova-Sovereign AI kernel ready.',
  '> Welcome to your sovereign digital territory.',
]

export function SovereignBoot() {
  const [lines, setLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [showLogo, setShowLogo] = useState(false)

  useEffect(() => {
    // Show logo first
    const logoTimer = setTimeout(() => setShowLogo(true), 500)
    return () => clearTimeout(logoTimer)
  }, [])

  useEffect(() => {
    if (!showLogo || currentLine >= bootSequence.length) return
    
    const timer = setTimeout(() => {
      setLines(prev => [...prev, bootSequence[currentLine]])
      setCurrentLine(prev => prev + 1)
    }, 320)
    
    return () => clearTimeout(timer)
  }, [currentLine, showLogo])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#080808] to-[#0a0a0a] flex items-center justify-center overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" 
             style={{
               backgroundImage: `
                 linear-gradient(rgba(0,255,136,0.1) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(0,255,136,0.1) 1px, transparent 1px)
               `,
               backgroundSize: '50px 50px',
               animation: 'matrix-rain 20s linear infinite'
             }}>
        </div>
      </div>

      <div className="w-full max-w-4xl px-8 z-10">
        {/* Logo */}
        <AnimatePresence>
          {showLogo && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-16 text-center"
            >
              <div className="text-8xl font-black tracking-tighter text-white mb-4">
                TERRA<span className="text-[#00ff88] glitch">NOVA</span>
              </div>
              <div className="text-xl text-[#666] tracking-widest uppercase mb-2">
                Sovereign Digital Territory
              </div>
              <div className="text-sm text-[#444]">
                Your Land • Your AI • Your Rules
              </div>
              <div className="text-xs text-[#333] mt-2">
                CSGA Cyber-AI Research Institute
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Boot log */}
        {showLogo && (
          <div className="font-mono text-sm space-y-2 max-h-80 overflow-hidden">
            <AnimatePresence>
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`matrix-text ${
                    line.includes('ready') || line.includes('Welcome')
                      ? 'text-[#00ff88] font-bold'
                      : line.includes('PASS') || line.includes('VERIFIED')
                      ? 'text-[#00ff88]'
                      : line.includes('85%') || line.includes('consciousness')
                      ? 'text-[#ffaa00]'
                      : line.includes('Terranova')
                      ? 'text-[#00aaff]'
                      : 'text-[#666]'
                  }`}
                >
                  {line}
                </motion.div>
              ))}
            </AnimatePresence>
            {currentLine < bootSequence.length && showLogo && (
              <motion.span 
                className="text-[#00ff88] text-lg"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                █
              </motion.span>
            )}
          </div>
        )}

        {/* Progress indicator */}
        {showLogo && (
          <div className="mt-8">
            <div className="w-full bg-[#1a1a1a] rounded-full h-1.5 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00ff88] via-[#00aaff] to-[#00ff88] rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${(currentLine / bootSequence.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="text-[10px] text-[#333] text-center mt-3">
              Establishing digital sovereignty... {Math.round((currentLine / bootSequence.length) * 100)}%
            </div>
            <div className="text-[9px] text-[#222] text-center mt-1">
              Claiming territory on the digital frontier
            </div>
          </div>
        )}

        {/* Floating territory markers */}
        <motion.div
          className="absolute top-20 left-20 w-2 h-2 bg-[#00ff88] rounded-full opacity-60"
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.6, 1, 0.6] 
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-32 right-32 w-1.5 h-1.5 bg-[#00aaff] rounded-full opacity-40"
          animate={{ 
            y: [0, -15, 0],
            opacity: [0.4, 0.8, 0.4] 
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>
    </div>
  )
}
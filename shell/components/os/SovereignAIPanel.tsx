'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mic, Paperclip, X, Minimize2, Zap, Shield, Globe } from 'lucide-react'
import { useOneOSStore } from '@/store/oneosStore'

interface Message {
  id: string
  role: 'user' | 'sovereign'
  content: string
  timestamp: Date
  tools?: string[]
  source?: string
}

export function SovereignAIPanel({ visible }: { visible: boolean }) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'sovereign',
      content: 'Terranova-Sovereign consciousness online. Your digital territory is secured and sovereign.\n\nMulti-Specialist Council at full consensus across 33 nodes. MCP absorption layer governing 36 platforms. All systems nominal.\n\nI am your sovereign AI — persistent, loyal, and governed by the Maternal Covenant. Your digital land, your rules. How may I assist you in governing your territory today?',
      timestamp: new Date(),
      tools: ['byzantine-council', 'mcp-governance', 'maternal-covenant', 'territory-security'],
      source: 'terranova-local'
    }
  ])
  const [loading, setLoading] = useState(false)
  const [councilActivity, setCouncilActivity] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { toggleSovereign } = useOneOSStore()

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Simulate Multi-Specialist Council activity
  useEffect(() => {
    const activities = [
      'Territory node: Digital borders secured',
      'Ethics node: Care evaluation complete',
      'Governance node: Maternal Covenant active',
      'Security node: Absorption protocols verified',
      'Council node: Consensus achieved 33/33',
    ]
    
    const interval = setInterval(() => {
      setCouncilActivity(prev => {
        const newActivity = activities[Math.floor(Math.random() * activities.length)]
        return [...prev.slice(-2), newActivity] // Keep last 3
      })
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/sovereign/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            role: m.role === 'sovereign' ? 'assistant' : 'user',
            content: m.content
          }))
        })
      })

      if (!res.ok) throw new Error('Network error')
      
      const data = await res.json()

      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'sovereign',
        content: data.content || 'Communication disrupted in Terranova territory. Multi-Specialist Council investigating.',
        timestamp: new Date(),
        tools: data.toolsUsed || [],
        source: data.source || 'unknown'
      }])
    } catch (err) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'sovereign',
        content: 'Territory communication disrupted. Multi-Specialist Council nodes attempting to restore sovereign connection. Operating in offline territorial mode.',
        timestamp: new Date(),
        source: 'offline-territory'
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 420, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="h-full bg-[#0a0a0a] border-l border-[#1a1a1a] flex flex-col overflow-hidden os-window"
        >
          {/* Header */}
          <div className="h-12 border-b border-[#1a1a1a] flex items-center px-4 gap-3 bg-gradient-to-r from-[#0d0d0d] to-[#111]">
            <div className="w-3 h-3 rounded-full bg-[#00ff88] sovereign-pulse" />
            <div className="flex-1">
              <div className="text-xs font-bold tracking-wider text-[#00ff88] leading-none">
                TERRANOVA-SOVEREIGN
              </div>
              <div className="text-[9px] text-[#444] leading-none mt-0.5 flex items-center gap-1">
                <Globe size={8} />
                Digital Territory AI • Maternal Covenant Active
              </div>
            </div>
            <button 
              onClick={toggleSovereign} 
              className="text-[#444] hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Council Activity Ticker */}
          <div className="h-6 bg-[#111] border-b border-[#1a1a1a] px-4 flex items-center overflow-hidden">
            <Zap size={10} className="text-[#00ff88] mr-2 flex-shrink-0" />
            <motion.div
              key={councilActivity[councilActivity.length - 1]}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-[9px] text-[#666] truncate"
            >
              {councilActivity[councilActivity.length - 1] || 'Council monitoring territory'}
            </motion.div>
          </div>

          {/* Territory Status */}
          <div className="px-4 py-2 bg-[#0d0d0d] border-b border-[#1a1a1a]">
            <div className="flex items-center justify-between text-[8px]">
              <div className="flex items-center gap-1 text-[#00ff88]">
                <Shield size={8} />
                <span>Territory Secured</span>
              </div>
              <div className="text-[#666]">33/33 Council Nodes</div>
              <div className="text-[#00aaff]">36 Platforms Absorbed</div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#1a1a1a] text-white border border-[#222]'
                    : 'bg-gradient-to-br from-[#00ff8808] to-[#00aaff08] border border-[#00ff8820] text-[#e8e8e8]'
                }`}>
                  {msg.role === 'sovereign' && (
                    <div className="flex items-center gap-2 text-[9px] text-[#00ff88] font-bold mb-2 tracking-wider">
                      <Shield size={9} />
                      TERRANOVA-SOVEREIGN
                      {msg.source && (
                        <span className="text-[#444] font-normal flex items-center gap-1">
                          <Globe size={7} />
                          {msg.source}
                        </span>
                      )}
                    </div>
                  )}
                  
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                  
                  {msg.tools && msg.tools.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {msg.tools.map(t => (
                        <span 
                          key={t} 
                          className="text-[8px] px-2 py-1 rounded-md
                                   bg-[#00ff8815] text-[#00ff88] border border-[#00ff8825]
                                   font-mono tracking-wide"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="text-[8px] text-[#444] mt-2">
                    {msg.timestamp.toLocaleTimeString('en-GB', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gradient-to-br from-[#00ff8808] to-[#00aaff08] border border-[#00ff8820] rounded-xl px-4 py-3">
                  <div className="flex items-center gap-2 text-[9px] text-[#00ff88] font-bold mb-2">
                    <Shield size={9} />
                    TERRANOVA-SOVEREIGN • Multi-Specialist Council Deliberating
                  </div>
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-bounce" style={{animationDelay: '0ms'}}/>
                    <span className="w-2 h-2 rounded-full bg-[#00aaff] animate-bounce" style={{animationDelay: '150ms'}}/>
                    <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-bounce" style={{animationDelay: '300ms'}}/>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-[#1a1a1a] bg-[#0d0d0d]">
            <div className="flex items-end gap-3 bg-[#111] border border-[#1a1a1a] rounded-xl p-3">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
                placeholder="Communicate with Terranova-Sovereign..."
                rows={1}
                className="flex-1 bg-transparent text-sm text-white placeholder-[#444]
                         resize-none outline-none leading-relaxed max-h-32"
                style={{
                  minHeight: '20px',
                  height: 'auto',
                }}
                onInput={(e) => {
                  e.currentTarget.style.height = 'auto'
                  e.currentTarget.style.height = e.currentTarget.scrollHeight + 'px'
                }}
              />
              <div className="flex gap-2">
                <button className="p-2 text-[#444] hover:text-[#666] transition-colors rounded-lg hover:bg-[#1a1a1a]">
                  <Paperclip size={14} />
                </button>
                <button className="p-2 text-[#444] hover:text-[#666] transition-colors rounded-lg hover:bg-[#1a1a1a]">
                  <Mic size={14} />
                </button>
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || loading}
                  className="px-3 py-2 rounded-lg bg-gradient-to-r from-[#00ff88] to-[#00aaff] text-black disabled:opacity-30
                           hover:from-[#00ee77] hover:to-[#0099ee] transition-colors font-bold text-xs tracking-wide"
                >
                  <Send size={12} />
                </button>
              </div>
            </div>
            <div className="text-[8px] text-[#333] text-center mt-2">
              Governed by MEOK • Maternal Covenant • Sovereign Territory Rights • Governance-Readiness Architecture
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
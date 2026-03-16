'use client'

import { useState } from 'react'
import { useOneOSStore } from '@/store/oneosStore'
import { Shield, Brain, Code, Globe, Database, BarChart3, Cpu, Network, Lock, FileText, Terminal, Settings, Zap, Users, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

const NATIVE_APPS = [
  { id: 'sovereign-console', title: 'Sovereign Console', icon: Brain, color: '#00ff88', type: 'native', description: 'Direct interface to Byzantine Council' },
  { id: 'byzantine-council', title: 'Council Monitor', icon: Network, color: '#00aaff', type: 'native', description: '33-node consensus dashboard' },
  { id: 'mcp-registry', title: 'MCP Registry', icon: Database, color: '#aa00ff', type: 'native', description: 'Absorption layer management' },
  { id: 'governance-dashboard', title: 'Governance', icon: Shield, color: '#ffaa00', type: 'native', description: '76 regulations compliance' },
  { id: 'terminal', title: 'Terminal', icon: Terminal, color: '#ff6600', type: 'native', description: 'System shell access' },
  { id: 'settings', title: 'System Settings', icon: Settings, color: '#ff0066', type: 'native', description: 'OneOS configuration' },
  { id: 'analytics', title: 'Analytics', icon: BarChart3, color: '#00ffaa', type: 'native', description: 'System metrics & insights' },
  { id: 'identity', title: 'Identity Vault', icon: Lock, color: '#ff4488', type: 'native', description: 'Sovereign identity management' },
]

const ABSORBED_PLATFORMS = [
  { 
    id: 'credo-ai', 
    title: 'Credo AI', 
    icon: Shield, 
    color: '#666', 
    type: 'absorbed',
    url: 'https://credo.ai', 
    mcpServer: 'credo-compliance',
    description: 'AI governance platform (absorbed)',
    status: 'governed'
  },
  { 
    id: 'chatgpt', 
    title: 'ChatGPT', 
    icon: Brain, 
    color: '#888', 
    type: 'absorbed',
    mcpServer: 'openai-mcp',
    description: 'OpenAI GPT models (absorbed)',
    status: 'pending'
  },
  { 
    id: 'claude', 
    title: 'Claude', 
    icon: Code, 
    color: '#999', 
    type: 'absorbed',
    mcpServer: 'anthropic-mcp',
    description: 'Anthropic Claude (absorbed)',
    status: 'governed'
  },
  { 
    id: 'external-1', 
    title: '+ Absorb Platform', 
    icon: Globe, 
    color: '#333', 
    type: 'absorb',
    description: 'Integrate new AI platform via MCP'
  },
]

const MATERNAL_COVENANT_APPS = [
  { id: 'care-metrics', title: 'Care Metrics', icon: Heart, color: '#ff88aa', type: 'native', description: 'Maternal Covenant monitoring' },
  { id: 'ethical-council', title: 'Ethics Council', icon: Users, color: '#88aaff', type: 'native', description: 'Moral reasoning engine' },
]

export function AppLauncher() {
  const { openApp, closeApp } = useOneOSStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const allApps = [...NATIVE_APPS, ...ABSORBED_PLATFORMS, ...MATERNAL_COVENANT_APPS]
  
  const filteredApps = allApps.filter(app => {
    const matchesSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || 
                          selectedCategory === app.type ||
                          (selectedCategory === 'covenant' && MATERNAL_COVENANT_APPS.includes(app))
    return matchesSearch && matchesCategory
  })

  const handleAppClick = (app: any) => {
    if (app.type === 'absorb') {
      // TODO: Open absorption wizard
      return
    }
    
    openApp({ 
      id: app.id, 
      title: app.title, 
      type: app.type, 
      app, 
      governed: app.status === 'governed' || app.type === 'native' 
    })
    closeApp('launcher')
  }

  return (
    <div className="w-full h-full p-8 overflow-y-auto bg-gradient-to-br from-[#080808] to-[#0a0a0a]">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-[#00ff88]" size={24} />
            <h1 className="text-2xl font-bold text-white">OneOS Applications</h1>
          </div>
          <p className="text-[#666] text-sm max-w-2xl">
            Native sovereign applications and absorbed AI platforms. All apps are governed by the 
            Byzantine Council and Maternal Covenant constitutional layer.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-8 flex gap-4 items-center">
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search applications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-[#111] border border-[#222] rounded-lg 
                       text-white placeholder-[#555] focus:outline-none focus:border-[#00ff88]"
            />
          </div>
          
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'native', label: 'Native' },
              { id: 'absorbed', label: 'Absorbed' },
              { id: 'covenant', label: 'Covenant' }
            ].map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-[#00ff88] text-black'
                    : 'bg-[#1a1a1a] text-[#666] hover:text-white'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Native Applications */}
        {(selectedCategory === 'all' || selectedCategory === 'native') && (
          <div className="mb-10">
            <h2 className="text-sm text-[#00ff88] tracking-widest uppercase mb-4 font-bold">
              Native Applications
            </h2>
            <div className="grid grid-cols-6 gap-4">
              {NATIVE_APPS.filter(app => 
                searchTerm === '' || 
                app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.description.toLowerCase().includes(searchTerm.toLowerCase())
              ).map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <AppIcon app={app} onClick={() => handleAppClick(app)} />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Absorbed Platforms */}
        {(selectedCategory === 'all' || selectedCategory === 'absorbed') && (
          <div className="mb-10">
            <h2 className="text-sm text-[#888] tracking-widest uppercase mb-2 font-bold">
              Absorbed Platforms
            </h2>
            <p className="text-[10px] text-[#444] mb-4">
              External AI platforms integrated via MCP governance layer
            </p>
            <div className="grid grid-cols-6 gap-4">
              {ABSORBED_PLATFORMS.filter(app => 
                searchTerm === '' || 
                app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.description.toLowerCase().includes(searchTerm.toLowerCase())
              ).map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 + 0.2 }}
                >
                  <AppIcon app={app} onClick={() => handleAppClick(app)} />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Maternal Covenant Apps */}
        {(selectedCategory === 'all' || selectedCategory === 'covenant') && (
          <div className="mb-10">
            <h2 className="text-sm text-[#ff88aa] tracking-widest uppercase mb-2 font-bold">
              Maternal Covenant
            </h2>
            <p className="text-[10px] text-[#444] mb-4">
              Care-based constitutional governance applications
            </p>
            <div className="grid grid-cols-6 gap-4">
              {MATERNAL_COVENANT_APPS.filter(app => 
                searchTerm === '' || 
                app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.description.toLowerCase().includes(searchTerm.toLowerCase())
              ).map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 + 0.4 }}
                >
                  <AppIcon app={app} onClick={() => handleAppClick(app)} />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* No results */}
        {filteredApps.length === 0 && (
          <div className="text-center py-12">
            <div className="text-[#444] text-lg mb-2">No applications found</div>
            <div className="text-[#666] text-sm">Try adjusting your search or category filter</div>
          </div>
        )}

      </div>
    </div>
  )
}

function AppIcon({ app, onClick }: { app: any; onClick: () => void }) {
  const Icon = app.icon
  const isAbsorbed = app.type === 'absorbed'
  const isAbsorbAction = app.type === 'absorb'
  
  return (
    <button
      onClick={onClick}
      disabled={app.status === 'pending'}
      className="flex flex-col items-center gap-3 p-4 rounded-2xl
               hover:bg-[#1a1a1a] transition-all group relative
               disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {/* App icon */}
      <div 
        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all
                   group-hover:scale-105 ${
                     isAbsorbAction 
                       ? 'border-2 border-dashed border-[#333] hover:border-[#555]' 
                       : ''
                   }`}
        style={{ 
          background: isAbsorbAction ? 'transparent' : `${app.color}15`, 
          border: isAbsorbAction ? undefined : `1px solid ${app.color}25` 
        }}
      >
        <Icon 
          size={24} 
          style={{ color: isAbsorbAction ? '#555' : app.color }} 
          className={isAbsorbAction ? 'group-hover:text-white' : ''}
        />
      </div>

      {/* App title */}
      <div className="text-center">
        <div className="text-[11px] text-[#999] group-hover:text-white
                       transition-colors leading-tight mb-1 font-medium">
          {app.title}
        </div>
        <div className="text-[9px] text-[#555] leading-tight max-w-[80px]">
          {app.description}
        </div>
      </div>

      {/* Status indicators */}
      {app.status === 'governed' && (
        <div className="absolute -top-1 -right-1">
          <div className="w-4 h-4 rounded-full bg-[#00ff88] flex items-center justify-center">
            <Shield size={8} className="text-black" />
          </div>
        </div>
      )}
      
      {app.status === 'pending' && (
        <div className="absolute -top-1 -right-1">
          <div className="w-4 h-4 rounded-full bg-[#ffaa00] animate-pulse" />
        </div>
      )}

      {isAbsorbed && (
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
          <div className="text-[8px] px-2 py-0.5 bg-[#222] text-[#888] rounded-full">
            MCP
          </div>
        </div>
      )}
    </button>
  )
}
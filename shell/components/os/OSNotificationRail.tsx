'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Shield, Zap, AlertTriangle, CheckCircle, X } from 'lucide-react'

interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error' | 'governance'
  title: string
  message: string
  timestamp: Date
  persistent?: boolean
}

export function OSNotificationRail() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'governance',
      title: 'Byzantine Council',
      message: '33 nodes at consensus • All governance checks passed',
      timestamp: new Date(),
      persistent: true
    },
    {
      id: '2',
      type: 'success',
      title: 'MCP Servers',
      message: '36 sector servers active and compliant',
      timestamp: new Date(),
      persistent: true
    }
  ])
  
  const [collapsed, setCollapsed] = useState(false)
  const [systemStats, setSystemStats] = useState({
    cpuUsage: 23,
    memoryUsage: 45,
    activeConnections: 12,
    governanceScore: 100
  })

  // Simulate system stats updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats({
        cpuUsage: Math.floor(Math.random() * 30) + 15,
        memoryUsage: Math.floor(Math.random() * 20) + 40,
        activeConnections: Math.floor(Math.random() * 10) + 8,
        governanceScore: Math.floor(Math.random() * 5) + 96
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // Add sample notifications periodically
  useEffect(() => {
    const sampleNotifications = [
      { type: 'info', title: 'System Update', message: 'OneOS kernel optimizations applied' },
      { type: 'success', title: 'Platform Absorbed', message: 'New AI platform successfully integrated via MCP' },
      { type: 'warning', title: 'Care Score', message: 'Decision required: maintain 85% care threshold' },
    ]

    const interval = setInterval(() => {
      if (notifications.filter(n => !n.persistent).length < 3) {
        const sample = sampleNotifications[Math.floor(Math.random() * sampleNotifications.length)]
        addNotification({
          ...sample,
          id: Date.now().toString(),
          timestamp: new Date()
        } as Notification)
      }
    }, 15000)

    return () => clearInterval(interval)
  }, [notifications])

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev].slice(0, 10))
    
    // Auto-remove non-persistent notifications after 10s
    if (!notification.persistent) {
      setTimeout(() => {
        removeNotification(notification.id)
      }, 10000)
    }
  }

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'governance': return Shield
      case 'success': return CheckCircle
      case 'warning': return AlertTriangle
      case 'error': return X
      default: return Bell
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'governance': return '#00ff88'
      case 'success': return '#00aa44'
      case 'warning': return '#ffaa00'
      case 'error': return '#ff4444'
      default: return '#666'
    }
  }

  if (collapsed) {
    return (
      <div className="w-12 h-full border-l border-[#1a1a1a] bg-[#0a0a0a] flex flex-col items-center py-4">
        <button
          onClick={() => setCollapsed(false)}
          className="p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors relative"
        >
          <Bell size={16} className="text-[#666]" />
          {notifications.filter(n => !n.persistent).length > 0 && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#ff4444] rounded-full" />
          )}
        </button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: 320 }}
      className="h-full border-l border-[#1a1a1a] bg-[#0a0a0a] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="h-12 border-b border-[#1a1a1a] flex items-center px-4 justify-between">
        <div className="flex items-center gap-2">
          <Bell size={14} className="text-[#666]" />
          <span className="text-xs font-medium text-white">System</span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="text-[#666] hover:text-white transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* System Stats */}
      <div className="p-4 border-b border-[#1a1a1a]">
        <div className="grid grid-cols-2 gap-3 text-[10px]">
          <div>
            <div className="text-[#666] mb-1">CPU</div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#1a1a1a] rounded-full h-1">
                <div 
                  className="h-full bg-[#00ff88] rounded-full transition-all duration-500"
                  style={{ width: `${systemStats.cpuUsage}%` }}
                />
              </div>
              <span className="text-white font-mono w-8">{systemStats.cpuUsage}%</span>
            </div>
          </div>
          
          <div>
            <div className="text-[#666] mb-1">Memory</div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#1a1a1a] rounded-full h-1">
                <div 
                  className="h-full bg-[#ffaa00] rounded-full transition-all duration-500"
                  style={{ width: `${systemStats.memoryUsage}%` }}
                />
              </div>
              <span className="text-white font-mono w-8">{systemStats.memoryUsage}%</span>
            </div>
          </div>

          <div>
            <div className="text-[#666] mb-1">Connections</div>
            <div className="text-[#00ff88] font-mono">{systemStats.activeConnections}</div>
          </div>
          
          <div>
            <div className="text-[#666] mb-1">Governance</div>
            <div className="text-[#00ff88] font-mono">{systemStats.governanceScore}%</div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence>
          {notifications.map(notification => {
            const Icon = getNotificationIcon(notification.type)
            const color = getNotificationColor(notification.type)
            
            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="p-4 border-b border-[#1a1a1a] hover:bg-[#0d0d0d] transition-colors group"
              >
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <Icon size={12} style={{ color }} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[11px] font-medium text-white leading-tight">
                        {notification.title}
                      </div>
                      {!notification.persistent && (
                        <button
                          onClick={() => removeNotification(notification.id)}
                          className="opacity-0 group-hover:opacity-100 text-[#666] hover:text-white transition-all"
                        >
                          <X size={10} />
                        </button>
                      )}
                    </div>
                    
                    <div className="text-[10px] text-[#666] leading-relaxed mt-1">
                      {notification.message}
                    </div>
                    
                    <div className="text-[8px] text-[#444] mt-2">
                      {notification.timestamp.toLocaleTimeString('en-GB', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
        
        {notifications.length === 0 && (
          <div className="p-6 text-center">
            <Bell size={24} className="text-[#333] mx-auto mb-2" />
            <div className="text-[11px] text-[#666]">No notifications</div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t border-[#1a1a1a]">
        <div className="text-[9px] text-[#666] mb-2 uppercase tracking-wider">Quick Actions</div>
        <div className="grid grid-cols-3 gap-1">
          <button className="p-2 rounded bg-[#1a1a1a] hover:bg-[#222] transition-colors text-[8px] text-[#888]">
            Clear All
          </button>
          <button className="p-2 rounded bg-[#1a1a1a] hover:bg-[#222] transition-colors text-[8px] text-[#888]">
            Settings
          </button>
          <button className="p-2 rounded bg-[#1a1a1a] hover:bg-[#222] transition-colors text-[8px] text-[#888]">
            Logs
          </button>
        </div>
      </div>
    </motion.div>
  )
}
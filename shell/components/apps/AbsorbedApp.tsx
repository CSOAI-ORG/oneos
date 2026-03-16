'use client'

import { useEffect, useRef, useState } from 'react'
import { Globe, Shield, Wifi, WifiOff } from 'lucide-react'

interface AbsorbedAppProps {
  app?: {
    url?: string
    mcpServer?: string
    title?: string
    id?: string
  }
}

export function AbsorbedApp({ app }: AbsorbedAppProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [connected, setConnected] = useState(false)
  const [mcpReady, setMcpReady] = useState(false)

  useEffect(() => {
    if (!app?.url) return

    const handleMessage = (event: MessageEvent) => {
      // PostMessage bridge for MCP tool calls
      if (event.data?.type === 'mcp-tool-call') {
        handleMCPToolCall(event.data)
      }
      if (event.data?.type === 'mcp-ready') {
        setMcpReady(true)
      }
    }

    window.addEventListener('message', handleMessage)
    setConnected(true)

    return () => {
      window.removeEventListener('message', handleMessage)
    }
  }, [app?.url])

  const handleMCPToolCall = async (data: { tool: string; params: Record<string, unknown> }) => {
    try {
      const res = await fetch('/api/mcp/absorb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          server: app?.mcpServer,
          tool: data.tool,
          params: data.params,
        }),
      })
      const result = await res.json()

      // Send result back to iframe
      iframeRef.current?.contentWindow?.postMessage(
        { type: 'mcp-tool-result', result },
        '*'
      )
    } catch (err) {
      iframeRef.current?.contentWindow?.postMessage(
        { type: 'mcp-tool-error', error: 'MCP bridge communication failed' },
        '*'
      )
    }
  }

  if (!app?.url) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#080808] text-center p-8">
        <div className="w-16 h-16 rounded-2xl bg-[#1a1a1a] border border-[#222] flex items-center justify-center mb-6">
          <Shield size={28} className="text-[#00ff88]" />
        </div>
        <div className="text-lg text-[#e8e8e8] font-bold mb-2">
          Tool-based Integration
        </div>
        <div className="text-sm text-[#666] max-w-sm mb-4">
          This platform operates via MCP tool calls only — no UI required.
          The sovereign governance layer manages all interactions.
        </div>
        {app?.mcpServer && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111] border border-[#1a1a1a]">
            <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="text-xs text-[#00ff88] font-mono">{app.mcpServer}</span>
            <span className="text-xs text-[#444]">active</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col bg-[#080808]">
      {/* Governance bar */}
      <div className="h-8 bg-[#0d0d0d] border-b border-[#1a1a1a] flex items-center px-4 gap-3">
        <div className="flex items-center gap-2">
          {connected ? (
            <Wifi size={10} className="text-[#00ff88]" />
          ) : (
            <WifiOff size={10} className="text-[#ff4444]" />
          )}
          <span className="text-[9px] text-[#666]">{app.url}</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          {app.mcpServer && (
            <span className="text-[8px] px-2 py-0.5 rounded-full bg-[#00ff8815] text-[#00ff88] border border-[#00ff8825] font-mono">
              MCP: {app.mcpServer}
            </span>
          )}
          {mcpReady && (
            <span className="text-[8px] px-2 py-0.5 rounded-full bg-[#00aaff15] text-[#00aaff] border border-[#00aaff25]">
              BRIDGE ACTIVE
            </span>
          )}
          <div className="flex items-center gap-1 text-[8px] text-[#00ff88]">
            <Shield size={8} />
            GOVERNED
          </div>
        </div>
      </div>

      {/* Absorbed iframe */}
      <iframe
        ref={iframeRef}
        src={app.url}
        className="flex-1 w-full border-0"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        title={app.title || 'Absorbed Platform'}
      />
    </div>
  )
}

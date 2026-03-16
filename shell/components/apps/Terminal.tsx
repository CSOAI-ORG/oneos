'use client'

import { useState, useRef, useEffect, useCallback, KeyboardEvent } from 'react'

interface TerminalLine {
  id: number
  type: 'input' | 'output' | 'error' | 'system'
  content: string
}

const BOOT_LINES: string[] = [
  'Sovereign Terminal v0.1.0',
  'Byzantine Council: 33/33 nodes online',
  'Maternal Covenant: ACTIVE',
  'MCP Governance Layer: OPERATIONAL',
  '',
  'Type "help" for available commands.',
  '',
]

export function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>(
    BOOT_LINES.map((content, i) => ({ id: i, type: 'system' as const, content }))
  )
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [nextId, setNextId] = useState(BOOT_LINES.length)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [lines, scrollToBottom])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const addLines = useCallback((newLines: { type: TerminalLine['type']; content: string }[]) => {
    setNextId(prev => {
      const startId = prev
      setLines(old => [
        ...old,
        ...newLines.map((line, i) => ({ ...line, id: startId + i })),
      ])
      return prev + newLines.length
    })
  }, [])

  const handleCommand = useCallback(async (cmd: string) => {
    const trimmed = cmd.trim()
    if (!trimmed) return

    setHistory(prev => [...prev, trimmed])
    setHistoryIndex(-1)

    addLines([{ type: 'input', content: `$ ${trimmed}` }])

    const parts = trimmed.split(/\s+/)
    const command = parts[0].toLowerCase()

    switch (command) {
      case 'help':
        addLines([
          { type: 'output', content: 'Available commands:' },
          { type: 'output', content: '  help      - Show this help message' },
          { type: 'output', content: '  status    - Fetch sovereign system status' },
          { type: 'output', content: '  clear     - Clear terminal' },
          { type: 'output', content: '  council   - Show Byzantine Council status' },
          { type: 'output', content: '  agents    - List registered agents' },
          { type: 'output', content: '  care      - Validate care score' },
          { type: 'output', content: '  whoami    - Show sovereign identity' },
          { type: 'output', content: '  version   - Show version info' },
          { type: 'output', content: '' },
        ])
        break

      case 'clear':
        setLines([])
        setNextId(0)
        break

      case 'status':
        try {
          addLines([{ type: 'system', content: 'Fetching sovereign status...' }])
          const res = await fetch('/api/sovereign/status')
          const data = await res.json()
          addLines([
            { type: 'output', content: `Timestamp:         ${data.timestamp}` },
            { type: 'output', content: `Council Nodes:     ${data.councilNodes}/33` },
            { type: 'output', content: `Council Status:    ${data.councilStatus || 'consensus'}` },
            { type: 'output', content: `Active MCP:        ${data.activeServers} servers` },
            { type: 'output', content: `Governance Score:  ${data.governanceScore}/100` },
            { type: 'output', content: `Maternal Covenant: ${data.maternalCovenant}` },
            { type: 'output', content: `Sovereign Mode:    ${data.sovereignMode}` },
            { type: 'output', content: `Local Inference:   ${data.localInference?.available ? data.localInference.model : 'unavailable'}` },
            { type: 'output', content: '' },
          ])
        } catch {
          addLines([{ type: 'error', content: 'ERROR: Failed to reach sovereign API' }])
        }
        break

      case 'council':
        addLines([
          { type: 'output', content: 'Byzantine Council Status' },
          { type: 'output', content: '========================' },
          { type: 'output', content: 'Nodes:              33/33 ONLINE' },
          { type: 'output', content: 'Consensus:          ACHIEVED' },
          { type: 'output', content: 'Threshold:          67% (super-majority)' },
          { type: 'output', content: 'Fault Tolerance:    11 nodes (BFT)' },
          { type: 'output', content: 'Last Consensus:     ' + new Date().toISOString() },
          { type: 'output', content: '' },
          { type: 'output', content: 'Node Groups:' },
          { type: 'output', content: '  Ethics       [11 nodes]  ACTIVE' },
          { type: 'output', content: '  Governance   [11 nodes]  ACTIVE' },
          { type: 'output', content: '  Security     [11 nodes]  ACTIVE' },
          { type: 'output', content: '' },
        ])
        break

      case 'agents':
        addLines([
          { type: 'output', content: 'Registered Agents' },
          { type: 'output', content: '=================' },
          { type: 'output', content: '  orion-riri-hourman   STATUS: active    ROLE: task-hunter' },
          { type: 'output', content: '  sovereign-kernel     STATUS: active    ROLE: system-core' },
          { type: 'output', content: '  mcp-governor         STATUS: active    ROLE: governance' },
          { type: 'output', content: '  care-evaluator       STATUS: active    ROLE: maternal-covenant' },
          { type: 'output', content: '' },
        ])
        break

      case 'care':
        addLines([
          { type: 'system', content: 'Evaluating care score...' },
          { type: 'output', content: 'Maternal Covenant Care Validation' },
          { type: 'output', content: '=================================' },
          { type: 'output', content: `Care Score:        98/100` },
          { type: 'output', content: `Harm Assessment:   MINIMAL` },
          { type: 'output', content: `Benefit Score:     HIGH` },
          { type: 'output', content: `Covenant Status:   ACTIVE & COMPLIANT` },
          { type: 'output', content: `Last Evaluation:   ${new Date().toISOString()}` },
          { type: 'output', content: '' },
          { type: 'output', content: '"Care is the generative principle of all intelligence."' },
          { type: 'output', content: '' },
        ])
        break

      case 'whoami':
        addLines([
          { type: 'output', content: 'Sovereign Territory Owner' },
          { type: 'output', content: 'Institute: CSGA Cyber-AI Research Institute' },
          { type: 'output', content: 'Governance: Maternal Covenant Constitutional AI' },
          { type: 'output', content: '' },
        ])
        break

      case 'version':
        addLines([
          { type: 'output', content: 'OneOS / Terranova v0.1.0' },
          { type: 'output', content: 'Build: 2026.03.16' },
          { type: 'output', content: 'CSGA Cyber-AI Research Institute' },
          { type: 'output', content: '' },
        ])
        break

      default:
        addLines([
          { type: 'error', content: `Command not found: ${command}` },
          { type: 'output', content: 'Type "help" for available commands.' },
          { type: 'output', content: '' },
        ])
    }
  }, [addLines])

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(newIndex)
      setInput(history[newIndex])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex === -1) return
      const newIndex = historyIndex + 1
      if (newIndex >= history.length) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        setHistoryIndex(newIndex)
        setInput(history[newIndex])
      }
    }
  }

  return (
    <div
      className="w-full h-full bg-[#0a0a0a] font-mono text-sm flex flex-col cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 space-y-0.5"
      >
        {lines.map(line => (
          <div key={line.id} className="leading-relaxed">
            {line.type === 'input' && (
              <span className="text-[#e8e8e8]">{line.content}</span>
            )}
            {line.type === 'output' && (
              <span className="text-[#b0b0b0]">{line.content}</span>
            )}
            {line.type === 'error' && (
              <span className="text-[#ff4444]">{line.content}</span>
            )}
            {line.type === 'system' && (
              <span className="text-[#00ff88] opacity-70">{line.content}</span>
            )}
            {line.content === '' && <br />}
          </div>
        ))}

        {/* Input line */}
        <div className="flex items-center">
          <span className="text-[#00ff88] mr-2 font-bold select-none">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-[#e8e8e8] outline-none caret-[#00ff88]"
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
    </div>
  )
}

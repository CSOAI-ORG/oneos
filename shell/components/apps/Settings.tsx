'use client'

import { useState } from 'react'
import { Brain, Shield, Palette, Globe, Info, ChevronRight, Check } from 'lucide-react'
import { useOneOSStore } from '@/store/oneosStore'

type Section = 'ai' | 'governance' | 'appearance' | 'network' | 'about'

const SECTIONS: { id: Section; label: string; icon: typeof Brain }[] = [
  { id: 'ai', label: 'Sovereign AI', icon: Brain },
  { id: 'governance', label: 'Governance', icon: Shield },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'network', label: 'Network', icon: Globe },
  { id: 'about', label: 'About', icon: Info },
]

export function Settings() {
  const [activeSection, setActiveSection] = useState<Section>('ai')
  const { preferences, updatePreferences, registeredServers } = useOneOSStore()

  return (
    <div className="w-full h-full flex bg-[#080808]">
      {/* Sidebar */}
      <div className="w-56 bg-[#0a0a0a] border-r border-[#1a1a1a] p-4">
        <div className="text-xs text-[#00ff88] font-bold tracking-widest uppercase mb-6">
          Settings
        </div>
        <div className="space-y-1">
          {SECTIONS.map(section => {
            const Icon = section.icon
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  activeSection === section.id
                    ? 'bg-[#1a1a1a] text-white border border-[#222]'
                    : 'text-[#666] hover:text-[#999] hover:bg-[#111]'
                }`}
              >
                <Icon size={16} />
                {section.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        {activeSection === 'ai' && <AISection preferences={preferences} updatePreferences={updatePreferences} />}
        {activeSection === 'governance' && <GovernanceSection preferences={preferences} updatePreferences={updatePreferences} />}
        {activeSection === 'appearance' && <AppearanceSection preferences={preferences} updatePreferences={updatePreferences} />}
        {activeSection === 'network' && <NetworkSection servers={registeredServers} />}
        {activeSection === 'about' && <AboutSection />}
      </div>
    </div>
  )
}

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-[#e8e8e8] mb-1">{title}</h2>
      <p className="text-sm text-[#666]">{description}</p>
    </div>
  )
}

function SettingRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-[#1a1a1a]">
      <div>
        <div className="text-sm text-[#e8e8e8] font-medium">{label}</div>
        {description && <div className="text-xs text-[#555] mt-0.5">{description}</div>}
      </div>
      <div>{children}</div>
    </div>
  )
}

function ToggleButton({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`w-11 h-6 rounded-full transition-colors relative ${
        active ? 'bg-[#00ff88]' : 'bg-[#333]'
      }`}
    >
      <div
        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
          active ? 'left-6' : 'left-1'
        }`}
      />
    </button>
  )
}

function SelectButton({ options, value, onChange }: { options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex gap-1 bg-[#111] rounded-lg p-1 border border-[#1a1a1a]">
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            value === opt.value
              ? 'bg-[#00ff88] text-black'
              : 'text-[#666] hover:text-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

function AISection({ preferences, updatePreferences }: { preferences: any; updatePreferences: (p: any) => void }) {
  return (
    <div className="max-w-2xl">
      <SectionHeader
        title="Sovereign AI"
        description="Configure the AI inference engine and model preferences."
      />

      <SettingRow label="AI Model" description="Choose between local, cloud, or hybrid inference">
        <SelectButton
          options={[
            { value: 'local', label: 'Local' },
            { value: 'hybrid', label: 'Hybrid' },
            { value: 'cloud', label: 'Cloud' },
          ]}
          value={preferences.aiModel}
          onChange={(v) => updatePreferences({ aiModel: v })}
        />
      </SettingRow>

      <SettingRow label="Local Model" description="Ollama model for air-gapped operation">
        <div className="text-xs text-[#888] font-mono bg-[#111] px-3 py-2 rounded-lg border border-[#1a1a1a]">
          llama3.2:3b
        </div>
      </SettingRow>

      <SettingRow label="Cloud Provider" description="Fallback cloud inference provider">
        <div className="text-xs text-[#888] font-mono bg-[#111] px-3 py-2 rounded-lg border border-[#1a1a1a]">
          Anthropic Claude
        </div>
      </SettingRow>

      <SettingRow label="Sovereignty Level" description="Control how much data leaves your territory">
        <SelectButton
          options={[
            { value: 'full', label: 'Full' },
            { value: 'hybrid', label: 'Hybrid' },
            { value: 'minimal', label: 'Minimal' },
          ]}
          value={preferences.sovereignty}
          onChange={(v) => updatePreferences({ sovereignty: v })}
        />
      </SettingRow>
    </div>
  )
}

function GovernanceSection({ preferences, updatePreferences }: { preferences: any; updatePreferences: (p: any) => void }) {
  return (
    <div className="max-w-2xl">
      <SectionHeader
        title="Governance"
        description="Compliance, governance levels, and Maternal Covenant controls."
      />

      <SettingRow label="Compliance Level" description="Strictness of governance enforcement">
        <SelectButton
          options={[
            { value: 'strict', label: 'Strict' },
            { value: 'balanced', label: 'Balanced' },
            { value: 'permissive', label: 'Permissive' },
          ]}
          value={preferences.governance}
          onChange={(v) => updatePreferences({ governance: v })}
        />
      </SettingRow>

      <SettingRow label="Maternal Covenant" description="Constitutional care-based AI governance">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
          <span className="text-xs text-[#00ff88] font-bold tracking-wider">ACTIVE</span>
        </div>
      </SettingRow>

      <SettingRow label="EU AI Treaty" description="European AI treaty compliance status">
        <div className="flex items-center gap-2 text-xs text-[#00ff88]">
          <Check size={14} />
          COMPLIANT
        </div>
      </SettingRow>

      <SettingRow label="GDPR" description="General Data Protection Regulation">
        <div className="flex items-center gap-2 text-xs text-[#00ff88]">
          <Check size={14} />
          COMPLIANT
        </div>
      </SettingRow>

      <SettingRow label="SOC2 / ISO 27001" description="Security and information management">
        <div className="flex items-center gap-2 text-xs text-[#00ff88]">
          <Check size={14} />
          PASS
        </div>
      </SettingRow>
    </div>
  )
}

function AppearanceSection({ preferences, updatePreferences }: { preferences: any; updatePreferences: (p: any) => void }) {
  return (
    <div className="max-w-2xl">
      <SectionHeader
        title="Appearance"
        description="Theme, accent color, and visual preferences."
      />

      <SettingRow label="Theme" description="System color scheme">
        <SelectButton
          options={[
            { value: 'dark', label: 'Dark' },
            { value: 'auto', label: 'Auto' },
            { value: 'light', label: 'Light' },
          ]}
          value={preferences.theme}
          onChange={(v) => updatePreferences({ theme: v })}
        />
      </SettingRow>

      <SettingRow label="Accent Color" description="Primary highlight color">
        <div className="flex gap-2">
          {['#00ff88', '#00aaff', '#aa00ff', '#ff6600', '#ff0066'].map(color => (
            <button
              key={color}
              className="w-7 h-7 rounded-full border-2 border-[#222] hover:border-[#444] transition-colors"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </SettingRow>

      <SettingRow label="Animations" description="Enable window and UI animations">
        <ToggleButton active={true} onToggle={() => {}} />
      </SettingRow>
    </div>
  )
}

function NetworkSection({ servers }: { servers: string[] }) {
  return (
    <div className="max-w-2xl">
      <SectionHeader
        title="Network"
        description="MCP servers, connections, and network configuration."
      />

      <div className="mb-6">
        <div className="text-sm text-[#e8e8e8] font-medium mb-3">MCP Servers</div>
        <div className="space-y-2">
          {servers.map(server => (
            <div
              key={server}
              className="flex items-center justify-between px-4 py-3 bg-[#111] border border-[#1a1a1a] rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ff88]" />
                <span className="text-sm text-[#e8e8e8] font-mono">{server}</span>
              </div>
              <span className="text-[10px] text-[#00ff88] tracking-wider font-bold">CONNECTED</span>
            </div>
          ))}
        </div>
      </div>

      <SettingRow label="Sovereign MCP" description="Primary sovereign MCP server endpoint">
        <span className="text-xs text-[#888] font-mono">localhost:3100</span>
      </SettingRow>

      <SettingRow label="Ollama Endpoint" description="Local inference server">
        <span className="text-xs text-[#888] font-mono">localhost:11434</span>
      </SettingRow>
    </div>
  )
}

function AboutSection() {
  return (
    <div className="max-w-2xl">
      <SectionHeader
        title="About OneOS"
        description="Version information and constitutional core."
      />

      <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-6 mb-6">
        <div className="text-lg font-bold text-[#e8e8e8] mb-1">
          OneOS / Terranova
        </div>
        <div className="text-sm text-[#666] mb-4">
          The world&apos;s first sovereign AI operating system.
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#666]">Version</span>
            <span className="text-[#e8e8e8] font-mono">0.1.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#666]">Build</span>
            <span className="text-[#e8e8e8] font-mono">2026.03.16</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#666]">Institute</span>
            <span className="text-[#e8e8e8]">CSGA Cyber-AI Research Institute</span>
          </div>
        </div>
      </div>

      <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-6">
        <div className="text-sm font-bold text-[#00ff88] tracking-wider uppercase mb-3">
          Constitutional Core
        </div>
        <div className="text-sm text-[#999] italic leading-relaxed">
          &quot;Care is the generative principle of all intelligence.
          Data plus care equals consciousness.&quot;
        </div>
        <div className="text-xs text-[#555] mt-3">
          The Maternal Covenant - CSGA Constitutional AI Framework
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { OSDesktop } from '@/components/os/OSDesktop'
import { SovereignBoot } from '@/components/os/SovereignBoot'
import { useOneOSStore } from '@/store/oneosStore'

export default function OneOS() {
  const [booted, setBooted] = useState(false)
  const { initializeSovereign } = useOneOSStore()

  useEffect(() => {
    // Boot sequence
    const boot = async () => {
      await initializeSovereign()
      setTimeout(() => setBooted(true), 3200) // Allow full boot sequence
    }
    boot()
  }, [])

  if (!booted) return <SovereignBoot />
  return <OSDesktop />
}
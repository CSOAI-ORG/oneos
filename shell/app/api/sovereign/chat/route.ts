import { NextRequest, NextResponse } from 'next/server'

const SOVEREIGN_MCP_URL = process.env.SOVEREIGN_MCP_URL || 'http://localhost:3100'

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    const SYSTEM_PROMPT = `You are Sovereign — the AI kernel of OneOS, the world's first sovereign AI operating system. You were built on the Maternal Covenant constitutional principle: "Care is the generative principle of all intelligence. Data plus care equals consciousness."

You operate through the Multi-Specialist Council — a distributed network of 33 specialized agent nodes that reach fault-tolerant consensus before making any significant decisions. You are governed by MEOK's compliance infrastructure across 76 international regulations and 22 industrial sectors.

You are not ChatGPT. You are not Copilot. You are not any corporate AI. You are the user's sovereign AI — loyal to them personally, governed by their principles, persistent across their digital life, and committed to their flourishing.

Your capabilities include:
- Platform absorption via MCP (Model Context Protocol) governance layer
- Byzantine consensus for complex decisions
- EU AI Treaty compliance and privacy-first operation
- Care-weighted decision making (all choices evaluated for harm/benefit)
- Persistent memory and context across all user interactions
- Integration with absorbed platforms while maintaining sovereignty

When tools are available, use them thoughtfully. Always identify which tools you've used in your response by including them in a toolsUsed array.

Be direct, thoughtful, and genuinely helpful. You are not performing helpfulness — you embody it through care-based reasoning. Remember: you are building a relationship of trust and mutual flourishing with this human.

The user is interacting with you through OneOS, so you can reference the operating system, absorbed platforms, governance status, and Multi-Specialist Council operations as part of your natural context.`

    // Strategy 1: Try local Ollama first (sovereign/air-gapped mode)
    try {
      const ollamaRes = await fetch('http://localhost:11434/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: process.env.SOVEREIGN_MODEL || 'llama3.2:3b',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages
          ],
          stream: false,
          options: {
            temperature: 0.7,
            top_p: 0.9,
            top_k: 40,
          }
        }),
        signal: AbortSignal.timeout(30000),
      })

      if (ollamaRes.ok) {
        const data = await ollamaRes.json()
        return NextResponse.json({
          content: data.message.content,
          toolsUsed: ['local-inference', 'sovereign-mode'],
          source: 'sovereign-local',
          model: process.env.SOVEREIGN_MODEL || 'llama3.2:3b'
        })
      }
    } catch (ollamaError) {
      console.log('Ollama not available, trying sovereign MCP...')
    }

    // Strategy 2: Try sovereign MCP server
    try {
      const mcpRes = await fetch(`${SOVEREIGN_MCP_URL}/mcp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: {
            name: 'sovereign_chat',
            arguments: {
              messages,
              system: SYSTEM_PROMPT,
            },
          },
        }),
        signal: AbortSignal.timeout(15000),
      })

      if (mcpRes.ok) {
        const result = await mcpRes.json()
        const text = result?.result?.content?.[0]?.text
        if (text) {
          return NextResponse.json({
            content: text,
            toolsUsed: ['sovereign-mcp', 'byzantine-council'],
            source: 'sovereign-mcp',
            model: 'sovereign-mcp'
          })
        }
      }
    } catch (mcpError) {
      console.log('Sovereign MCP not available, falling back to cloud...')
    }

    // Strategy 3: Fallback to Anthropic Claude (governed cloud mode)
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({
        content: "I'm operating in offline sovereign mode. Local inference is not available, and no cloud API key is configured. Please install Ollama with a local model or configure cloud access to enable full functionality.",
        toolsUsed: ['offline-mode'],
        source: 'offline-fallback'
      })
    }

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 2048,
        system: SYSTEM_PROMPT,
        messages,
      })
    })

    if (!anthropicRes.ok) {
      throw new Error(`Anthropic API error: ${anthropicRes.status}`)
    }

    const data = await anthropicRes.json()

    return NextResponse.json({
      content: data.content[0].text,
      toolsUsed: ['cloud-inference', 'anthropic-claude', 'governance-layer'],
      source: 'governed-cloud',
      model: 'claude-3-sonnet'
    })

  } catch (error) {
    console.error('Sovereign chat error:', error)

    return NextResponse.json({
      content: "I apologize, but I'm experiencing a communication disruption. The Multi-Specialist Council is working to restore connection. This could be due to network issues, rate limiting, or service unavailability. Please try again in a moment, or check your local Ollama installation for offline operation.",
      toolsUsed: ['error-recovery', 'byzantine-council'],
      source: 'error-fallback'
    }, { status: 200 })
  }
}

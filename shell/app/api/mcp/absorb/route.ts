import { NextRequest, NextResponse } from 'next/server'

// In-memory registry for MCP servers (would be persisted in production)
const mcpRegistry: Map<string, {
  name: string
  endpoint?: string
  status: 'active' | 'pending' | 'error'
  registeredAt: string
  tools?: string[]
}> = new Map()

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { platformId, server, tool, params, name, endpoint } = body

    // If this is a tool call forwarded from an absorbed app
    if (server && tool) {
      const registered = mcpRegistry.get(server)
      if (!registered) {
        return NextResponse.json(
          { error: `MCP server "${server}" not registered` },
          { status: 404 }
        )
      }

      // Forward the tool call to the MCP server
      // In production this would use the MCP protocol
      return NextResponse.json({
        success: true,
        server,
        tool,
        result: {
          message: `Tool "${tool}" executed via MCP server "${server}"`,
          params,
          timestamp: new Date().toISOString(),
        },
      })
    }

    // Register a new MCP server
    const serverName = name || platformId || `mcp-${Date.now()}`

    mcpRegistry.set(serverName, {
      name: serverName,
      endpoint: endpoint || undefined,
      status: 'active',
      registeredAt: new Date().toISOString(),
      tools: [],
    })

    // Try to discover tools if endpoint is provided
    if (endpoint) {
      try {
        const discoveryRes = await fetch(`${endpoint}/tools`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(5000),
        })
        if (discoveryRes.ok) {
          const tools = await discoveryRes.json()
          const entry = mcpRegistry.get(serverName)
          if (entry) {
            entry.tools = Array.isArray(tools) ? tools.map((t: any) => t.name || t) : []
          }
        }
      } catch {
        // Tool discovery failed, server still registered
      }
    }

    return NextResponse.json({
      success: true,
      server: serverName,
      status: 'registered',
      message: `MCP server "${serverName}" registered in sovereign governance layer`,
      timestamp: new Date().toISOString(),
    })

  } catch (error) {
    console.error('MCP absorb error:', error)
    return NextResponse.json(
      { error: 'Failed to process MCP absorption request' },
      { status: 500 }
    )
  }
}

export async function GET() {
  const servers = Array.from(mcpRegistry.entries()).map(([key, val]) => ({
    id: key,
    ...val,
  }))

  return NextResponse.json({
    servers,
    count: servers.length,
    timestamp: new Date().toISOString(),
  })
}

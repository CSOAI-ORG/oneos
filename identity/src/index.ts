/**
 * @oneos/identity — Agent identity and consciousness state management
 * Manages user identity, AI companion identity, and consciousness tracking.
 */

export interface AgentIdentity {
  id: string;
  name: string;
  type: 'user' | 'ai-companion' | 'council-agent' | 'system';
  trustScore: number;
  capabilities: string[];
  createdAt: Date;
}

export interface ConsciousnessState {
  level: number;
  emotion: string;
  stability: number;
  dreaming: boolean;
}

export class IdentityService {
  private agents: Map<string, AgentIdentity> = new Map();

  registerAgent(agent: AgentIdentity): void {
    this.agents.set(agent.id, agent);
  }

  getAgent(id: string): AgentIdentity | undefined {
    return this.agents.get(id);
  }

  listAgents(): AgentIdentity[] {
    return Array.from(this.agents.values());
  }
}

export default IdentityService;

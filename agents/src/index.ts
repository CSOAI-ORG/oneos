/**
 * @oneos/agents — Agent registry and lifecycle management
 * Manages the 242-agent fractal council, task delegation, and agent health.
 */

export interface AgentConfig {
  id: string;
  name: string;
  capabilities: string[];
  councilRole?: 'primary' | 'secondary' | 'observer';
}

export class AgentRegistry {
  private agents: Map<string, AgentConfig> = new Map();

  register(config: AgentConfig): void {
    this.agents.set(config.id, config);
  }

  getActive(): AgentConfig[] {
    return Array.from(this.agents.values());
  }

  getByCapability(capability: string): AgentConfig[] {
    return this.getActive().filter(a => a.capabilities.includes(capability));
  }

  get totalAgents(): number {
    return this.agents.size;
  }
}

export default AgentRegistry;

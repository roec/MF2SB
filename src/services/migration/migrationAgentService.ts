import { agentRuns } from '../../data/mockData';
import type { AgentRun } from '../../types/domain';

export const migrationAgentService = {
  async listAgentRuns(): Promise<AgentRun[]> {
    return agentRuns;
  },
  async rerunAgent(agentId: string): Promise<{ status: string; agentId: string }> {
    return { status: 'queued', agentId };
  },
};

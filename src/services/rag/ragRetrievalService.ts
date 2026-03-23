import { knowledgeDocs } from '../../data/mockData';
import type { KnowledgeDocument } from '../../types/domain';

export const ragRetrievalService = {
  async retrieveByAgent(agent: string): Promise<KnowledgeDocument[]> {
    return knowledgeDocs.filter((doc) => doc.groundedAgent === agent);
  },
};

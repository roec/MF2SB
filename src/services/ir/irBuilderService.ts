import { irData } from '../../data/mockData';
import type { IntermediateRepresentation } from '../../types/domain';

export const irBuilderService = {
  async getCurrentIr(): Promise<IntermediateRepresentation> {
    return irData;
  },
};

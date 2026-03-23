import { reviewQueue, validationFindings } from '../../data/mockData';

export const reviewService = {
  async getReviewQueue() {
    return reviewQueue;
  },
  async getValidationSummary() {
    return {
      unitCoverage: 87,
      integrationCoverage: 74,
      findings: validationFindings,
      traceabilityScore: 0.93,
    };
  },
};

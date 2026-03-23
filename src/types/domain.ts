export type MigrationStatus = 'pending' | 'running' | 'completed' | 'failed' | 'needs_review';

export interface LegacyArtifact {
  id: string;
  type: 'COBOL' | 'COPYBOOK' | 'JCL' | 'VSAM' | 'DB2' | 'CICS' | 'BMS';
  name: string;
  system: string;
  content: string;
  metadata: Record<string, string | number>;
  relatedArtifacts: string[];
}

export interface KnowledgeDocument {
  id: string;
  category: string;
  title: string;
  relevance: number;
  tags: string[];
  excerpt: string;
  groundedAgent: string;
}

export interface IntermediateRepresentation {
  programIR: Record<string, unknown>;
  dataIR: Record<string, unknown>;
  logicIR: Record<string, unknown>;
  sourceTrace: Array<{ sourceRef: string; targetRef: string; confidence: number }>;
}

export interface AgentRun {
  id: string;
  agent: string;
  purpose: string;
  inputSummary: string;
  processing: string;
  outputSummary: string;
  status: MigrationStatus;
  warnings: string[];
  retrievedKnowledge: string[];
  logs: string[];
}

export interface SemanticMapping {
  legacyConstruct: string;
  businessMeaning: string;
  springBootTarget: string;
  layer: 'API' | 'Application' | 'Domain' | 'Infrastructure';
}

export interface TreeNode {
  name: string;
  type: 'folder' | 'file';
  children?: TreeNode[];
}

export interface GeneratedCodeFile {
  path: string;
  language: 'java' | 'json' | 'yaml';
  content: string;
  sourceTraceRefs: string[];
}

export interface ValidationFinding {
  id: string;
  type: 'diff' | 'risk' | 'assumption' | 'reviewer';
  severity: 'low' | 'medium' | 'high';
  title: string;
  detail: string;
  confidence: number;
}

export interface ReviewItem {
  id: string;
  title: string;
  owner: string;
  status: 'pending' | 'approved' | 'rejected';
  comment: string;
  overrideNote?: string;
}

import { AgentPipelinePage } from '../features/agent-pipeline/AgentPipelinePage';
import { GeneratedCodePage } from '../features/code-viewer/GeneratedCodePage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { IrPage } from '../features/ir/IrPage';
import { LegacyAssetsPage } from '../features/legacy-assets/LegacyAssetsPage';
import { LlmConsolePage } from '../features/llm-console/LlmConsolePage';
import { OutputsPage } from '../features/outputs/OutputsPage';
import { RagKnowledgePage } from '../features/rag-knowledge/RagKnowledgePage';
import { ReviewCenterPage } from '../features/review-center/ReviewCenterPage';
import { SemanticMappingPage } from '../features/semantic-mapping/SemanticMappingPage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { ValidationAuditPage } from '../features/validation-audit/ValidationAuditPage';

export const routes = [
  { path: '/', label: 'Dashboard', element: <DashboardPage /> },
  { path: '/legacy-assets', label: 'Legacy Assets', element: <LegacyAssetsPage /> },
  { path: '/rag-knowledge', label: 'RAG Knowledge', element: <RagKnowledgePage /> },
  { path: '/intermediate-representation', label: 'Intermediate Representation', element: <IrPage /> },
  { path: '/agent-pipeline', label: 'Agent Pipeline', element: <AgentPipelinePage /> },
  { path: '/semantic-mapping', label: 'Semantic Mapping', element: <SemanticMappingPage /> },
  { path: '/spring-boot-outputs', label: 'Spring Boot Outputs', element: <OutputsPage /> },
  { path: '/generated-code', label: 'Generated Code', element: <GeneratedCodePage /> },
  { path: '/validation-audit', label: 'Validation & Audit', element: <ValidationAuditPage /> },
  { path: '/review-center', label: 'Review Center', element: <ReviewCenterPage /> },
  { path: '/llm-console', label: 'DeepSeek Console', element: <LlmConsolePage /> },
  { path: '/settings', label: 'Settings', element: <SettingsPage /> },
];

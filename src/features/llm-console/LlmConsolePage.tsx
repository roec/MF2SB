import { PageHeader } from '../../components/common/PageHeader';
import { JsonViewer } from '../../components/viewers/JsonViewer';
import { usePlatformStore } from '../../store/usePlatformStore';

const sampleRequest = {
  model: 'deepseek-chat',
  task: 'semantic_parse_cobol',
  target: 'Spring Boot + JPA + RESTful API',
  response_format: 'json_object',
};

const sampleResponse = {
  useCase: 'Retrieve Customer',
  recommendedEndpoint: 'GET /api/customers/{id}',
  jpaEntity: 'Customer',
  confidence: 0.94,
};

export const LlmConsolePage = () => {
  const settings = usePlatformStore();

  return (
    <section className="space-y-4">
      <PageHeader title="DeepSeek Integration Console" description="LLM provider configuration, structured output previews, and agent prompt observability." />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card"><p className="text-xs text-slate-500">Provider</p><p className="font-semibold">DeepSeek</p></div>
        <div className="card"><p className="text-xs text-slate-500">Base URL</p><p className="text-sm">{settings.deepseekBaseUrl}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Mode</p><p className="font-semibold">{settings.mockMode ? 'Mock' : 'Live'}</p></div>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <div><h3 className="mb-2 font-semibold">Prompt / Request Preview</h3><JsonViewer data={sampleRequest} /></div>
        <div><h3 className="mb-2 font-semibold">Structured Response Sample</h3><JsonViewer data={sampleResponse} /></div>
      </div>
    </section>
  );
};

import { PageHeader } from '../../components/common/PageHeader';
import { PipelineDiagram } from '../../components/viewers/PipelineDiagram';
import { agentRuns } from '../../data/mockData';

const pipeline = [
  'Inventory Agent',
  'COBOL Parser Agent',
  'Use Case Mapper Agent',
  'Domain Modeler Agent',
  'Persistence Agent',
  'API Designer Agent',
  'Code Generator Agent',
  'Test & Diff Agent',
  'Reviewer / Fixer Agent',
];

export const AgentPipelinePage = () => (
  <section className="space-y-4">
    <PageHeader title="Agent Pipeline" description="Agentic semantic migration orchestration powered by DeepSeek with inspectable step inputs and outputs." />
    <PipelineDiagram steps={pipeline} />
    <div className="grid gap-4 lg:grid-cols-2">
      {agentRuns.map((run) => (
        <article key={run.id} className="card">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{run.agent}</h3>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{run.status}</span>
          </div>
          <p className="mt-2 text-sm text-slate-600">{run.purpose}</p>
          <p className="mt-2 text-xs text-slate-500">Input: {run.inputSummary}</p>
          <p className="text-xs text-slate-500">Output: {run.outputSummary}</p>
          <button className="mt-3 rounded bg-enterprise-700 px-3 py-1 text-xs font-semibold text-white">Rerun Agent</button>
        </article>
      ))}
    </div>
  </section>
);

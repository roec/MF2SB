import { PageHeader } from '../../components/common/PageHeader';
import { KpiCard } from '../../components/cards/KpiCard';
import { DataTable } from '../../components/tables/DataTable';
import { agentRuns, kpis } from '../../data/mockData';

export const DashboardPage = () => (
  <section className="space-y-4">
    <PageHeader title="Dashboard" description="Portfolio-level view of semantic COBOL to Spring Boot + JPA + RESTful API modernization runs." />
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.label} {...kpi} />
      ))}
    </div>
    <DataTable
      columns={[
        { key: 'agent', label: 'Agent' },
        { key: 'status', label: 'Status' },
        { key: 'outputSummary', label: 'Last Output' },
      ]}
      rows={agentRuns.map((a) => ({ agent: a.agent, status: a.status, outputSummary: a.outputSummary }))}
    />
  </section>
);

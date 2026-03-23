import { PageHeader } from '../../components/common/PageHeader';
import { validationFindings } from '../../data/mockData';

export const ValidationAuditPage = () => (
  <section className="space-y-4">
    <PageHeader title="Validation & Audit" description="Traceability, confidence, diff checks, risk flags, and governance checkpoints." />
    <div className="grid gap-4 md:grid-cols-3">
      <div className="card"><p className="text-xs text-slate-500">Unit Test Coverage</p><p className="text-2xl font-semibold">87%</p></div>
      <div className="card"><p className="text-xs text-slate-500">Integration Coverage</p><p className="text-2xl font-semibold">74%</p></div>
      <div className="card"><p className="text-xs text-slate-500">Traceability Score</p><p className="text-2xl font-semibold">0.93</p></div>
    </div>
    <div className="space-y-3">
      {validationFindings.map((finding) => (
        <article key={finding.id} className="card">
          <div className="flex items-center justify-between"><h3 className="font-semibold">{finding.title}</h3><span className="text-xs">{finding.severity}</span></div>
          <p className="mt-1 text-sm text-slate-600">{finding.detail}</p>
          <p className="mt-1 text-xs text-slate-500">Confidence: {finding.confidence}</p>
        </article>
      ))}
    </div>
  </section>
);

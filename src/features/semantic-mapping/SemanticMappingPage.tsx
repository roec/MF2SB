import { PageHeader } from '../../components/common/PageHeader';
import { semanticMappings } from '../../data/mockData';

export const SemanticMappingPage = () => (
  <section className="space-y-4">
    <PageHeader title="Semantic Mapping Workspace" description="Explicit COBOL construct → business intent → Spring Boot + JPA + RESTful API implementation mapping matrix." />
    <div className="space-y-3">
      {semanticMappings.map((mapping) => (
        <div key={mapping.legacyConstruct} className="card grid gap-3 md:grid-cols-3">
          <div><p className="text-xs uppercase text-slate-500">Legacy</p><p className="font-medium">{mapping.legacyConstruct}</p></div>
          <div><p className="text-xs uppercase text-slate-500">Business Meaning</p><p>{mapping.businessMeaning}</p></div>
          <div><p className="text-xs uppercase text-slate-500">Spring Boot Target</p><p>{mapping.springBootTarget}</p></div>
        </div>
      ))}
    </div>
  </section>
);

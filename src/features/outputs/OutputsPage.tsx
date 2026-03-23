import { PageHeader } from '../../components/common/PageHeader';
import { TreeViewer } from '../../components/viewers/TreeViewer';
import { outputTree } from '../../data/mockData';

export const OutputsPage = () => (
  <section className="space-y-4">
    <PageHeader title="Spring Boot Outputs" description="Generated project structure for API, application, domain, and infrastructure layers." />
    <TreeViewer nodes={outputTree} />
  </section>
);

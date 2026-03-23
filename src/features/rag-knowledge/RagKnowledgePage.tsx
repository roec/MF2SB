import { PageHeader } from '../../components/common/PageHeader';
import { knowledgeDocs } from '../../data/mockData';

export const RagKnowledgePage = () => (
  <section className="space-y-4">
    <PageHeader title="RAG Knowledge Workspace" description="Grounding context for DeepSeek agents: migration rules, Spring Boot templates, JPA mappings, and REST standards." />
    <div className="grid gap-4 lg:grid-cols-2">
      {knowledgeDocs.map((doc) => (
        <article key={doc.id} className="card">
          <p className="text-xs uppercase text-slate-500">{doc.category}</p>
          <h3 className="mt-1 font-semibold">{doc.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{doc.excerpt}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {doc.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-xs">{tag}</span>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-500">Grounded for: {doc.groundedAgent} • relevance {doc.relevance}</p>
        </article>
      ))}
    </div>
  </section>
);

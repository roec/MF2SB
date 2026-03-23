import { PageHeader } from '../../components/common/PageHeader';
import { CodeViewer } from '../../components/viewers/CodeViewer';
import { generatedCodeFiles } from '../../data/mockData';
import { usePlatformStore } from '../../store/usePlatformStore';

export const GeneratedCodePage = () => {
  const { selectedCodePath, setSelectedCodePath } = usePlatformStore();
  const selected = generatedCodeFiles.find((f) => f.path === selectedCodePath) ?? generatedCodeFiles[0];

  return (
    <section className="space-y-4">
      <PageHeader title="Generated Code" description="Inspectable Spring Boot + JPA + RESTful API artifacts with source trace references." />
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="card space-y-2">
          {generatedCodeFiles.map((file) => (
            <button key={file.path} onClick={() => setSelectedCodePath(file.path)} className="w-full rounded border border-slate-200 px-3 py-2 text-left text-sm hover:bg-slate-50">{file.path}</button>
          ))}
        </div>
        <div className="space-y-3">
          <div className="card flex items-center justify-between">
            <div>
              <h3 className="font-semibold">{selected.path}</h3>
              <p className="text-xs text-slate-500">Source trace: {selected.sourceTraceRefs.join(', ')}</p>
            </div>
            <button className="rounded bg-slate-900 px-3 py-1 text-xs text-white" onClick={() => navigator.clipboard.writeText(selected.content)}>Copy</button>
          </div>
          <CodeViewer language={selected.language} code={selected.content} />
        </div>
      </div>
    </section>
  );
};

import { PageHeader } from '../../components/common/PageHeader';
import { CodeViewer } from '../../components/viewers/CodeViewer';
import { legacyArtifacts } from '../../data/mockData';
import { usePlatformStore } from '../../store/usePlatformStore';

export const LegacyAssetsPage = () => {
  const { selectedArtifactId, setSelectedArtifactId } = usePlatformStore();
  const selected = legacyArtifacts.find((asset) => asset.id === selectedArtifactId) ?? legacyArtifacts[0];

  return (
    <section className="space-y-4">
      <PageHeader title="Legacy Assets" description="COBOL, Copybook, JCL, VSAM, DB2, CICS, and BMS artifacts with semantic migration context." />
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="card space-y-2">
          {legacyArtifacts.map((asset) => (
            <button key={asset.id} onClick={() => setSelectedArtifactId(asset.id)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-left text-sm hover:bg-slate-50">
              <p className="font-medium">{asset.name}</p>
              <p className="text-xs text-slate-500">{asset.type} • {asset.system}</p>
            </button>
          ))}
        </div>
        <div className="space-y-4">
          <div className="card grid gap-2 md:grid-cols-3">
            {Object.entries(selected.metadata).map(([key, value]) => (
              <div key={key} className="rounded bg-slate-50 p-3">
                <p className="text-xs uppercase text-slate-500">{key}</p>
                <p className="text-sm font-semibold">{value}</p>
              </div>
            ))}
          </div>
          <CodeViewer language="cobol" code={selected.content} />
        </div>
      </div>
    </section>
  );
};

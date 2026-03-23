import { PageHeader } from '../../components/common/PageHeader';
import { JsonViewer } from '../../components/viewers/JsonViewer';
import { irData } from '../../data/mockData';

export const IrPage = () => (
  <section className="space-y-4">
    <PageHeader title="Intermediate Representation" description="Program IR, Data IR, Logic IR, and source trace metadata controlling semantic transformation." />
    <div className="grid gap-4 xl:grid-cols-3">
      <div className="space-y-2"><h3 className="font-semibold">Program IR</h3><JsonViewer data={irData.programIR} /></div>
      <div className="space-y-2"><h3 className="font-semibold">Data IR</h3><JsonViewer data={irData.dataIR} /></div>
      <div className="space-y-2"><h3 className="font-semibold">Logic IR</h3><JsonViewer data={irData.logicIR} /></div>
    </div>
    <div className="card">
      <h3 className="font-semibold">sourceTrace</h3>
      <JsonViewer data={irData.sourceTrace} />
    </div>
  </section>
);

import { PageHeader } from '../../components/common/PageHeader';
import { reviewQueue } from '../../data/mockData';

export const ReviewCenterPage = () => (
  <section className="space-y-4">
    <PageHeader title="Review Center" description="Human-in-the-loop decisions, approval markers, comments, overrides, and risk acknowledgements." />
    {reviewQueue.map((item) => (
      <article key={item.id} className="card">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{item.title}</h3>
          <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{item.status}</span>
        </div>
        <p className="mt-1 text-sm text-slate-600">Owner: {item.owner}</p>
        <p className="mt-1 text-sm">{item.comment}</p>
        {item.overrideNote && <p className="mt-1 text-xs text-amber-700">Override: {item.overrideNote}</p>}
        <div className="mt-3 flex gap-2">
          <button className="rounded bg-emerald-600 px-3 py-1 text-xs text-white">Approve</button>
          <button className="rounded bg-rose-600 px-3 py-1 text-xs text-white">Reject</button>
        </div>
      </article>
    ))}
  </section>
);

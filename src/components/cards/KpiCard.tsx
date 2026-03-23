interface Props {
  label: string;
  value: string;
  delta: string;
}

export const KpiCard = ({ label, value, delta }: Props) => (
  <article className="card">
    <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
    <p className="mt-2 text-2xl font-semibold text-enterprise-700">{value}</p>
    <p className="mt-1 text-xs text-slate-500">{delta}</p>
  </article>
);

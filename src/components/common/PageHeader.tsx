interface Props {
  title: string;
  description: string;
}

export const PageHeader = ({ title, description }: Props) => (
  <div className="card">
    <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
    <p className="mt-1 text-sm text-slate-600">{description}</p>
  </div>
);

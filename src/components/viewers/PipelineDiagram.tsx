interface Props {
  steps: string[];
}

export const PipelineDiagram = ({ steps }: Props) => (
  <div className="card overflow-auto">
    <div className="flex min-w-max items-center gap-2">
      {steps.map((step, idx) => (
        <div key={step} className="flex items-center gap-2">
          <div className="rounded-lg bg-enterprise-50 px-3 py-2 text-sm font-medium text-enterprise-700 ring-1 ring-enterprise-100">{step}</div>
          {idx < steps.length - 1 && <span className="text-slate-400">➜</span>}
        </div>
      ))}
    </div>
  </div>
);

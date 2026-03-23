interface JsonViewerProps {
  data: unknown;
}

export const JsonViewer = ({ data }: JsonViewerProps) => (
  <pre className="max-h-[420px] overflow-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-100">
    {JSON.stringify(data, null, 2)}
  </pre>
);

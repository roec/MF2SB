import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface Props {
  language: string;
  code: string;
}

export const CodeViewer = ({ language, code }: Props) => (
  <div className="overflow-hidden rounded-xl ring-1 ring-slate-200">
    <SyntaxHighlighter language={language} style={oneLight} customStyle={{ margin: 0, minHeight: 280 }}>
      {code}
    </SyntaxHighlighter>
  </div>
);

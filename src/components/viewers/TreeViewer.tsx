import type { TreeNode } from '../../types/domain';

const Node = ({ node, level = 0, onSelect }: { node: TreeNode; level?: number; onSelect?: (name: string) => void }) => (
  <div>
    <button
      type="button"
      className="w-full rounded px-2 py-1 text-left text-sm hover:bg-slate-100"
      style={{ paddingLeft: `${level * 12 + 8}px` }}
      onClick={() => node.type === 'file' && onSelect?.(node.name)}
    >
      <span className="mr-2">{node.type === 'folder' ? '📁' : '📄'}</span>
      {node.name}
    </button>
    {node.children?.map((child) => (
      <Node key={`${node.name}-${child.name}`} node={child} level={level + 1} onSelect={onSelect} />
    ))}
  </div>
);

export const TreeViewer = ({ nodes, onSelect }: { nodes: TreeNode[]; onSelect?: (name: string) => void }) => (
  <div className="card max-h-[420px] overflow-auto">
    {nodes.map((node) => (
      <Node key={node.name} node={node} onSelect={onSelect} />
    ))}
  </div>
);

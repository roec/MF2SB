import React from 'react';

interface Column<T> {
  key: keyof T;
  label: string;
}

interface Props<T extends Record<string, React.ReactNode>> {
  columns: Column<T>[];
  rows: T[];
}

export const DataTable = <T extends Record<string, React.ReactNode>>({ columns, rows }: Props<T>) => (
  <div className="card overflow-auto">
    <table className="min-w-full text-sm">
      <thead>
        <tr className="border-b border-slate-200 text-left text-slate-500">
          {columns.map((column) => (
            <th key={String(column.key)} className="px-2 py-2 font-medium">
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx.toString()} className="border-b border-slate-100">
            {columns.map((column) => (
              <td key={String(column.key)} className="px-2 py-2 align-top">
                {row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

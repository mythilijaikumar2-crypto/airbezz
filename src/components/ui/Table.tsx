import * as React from 'react';
import { cn } from '@/utils/cn';
import { Card } from './Card';

export interface TableColumn<T> {
  key: string;
  header: string;
  render?: (row: T, index: number) => React.ReactNode;
  className?: string;
}

export interface TableProps<T> extends React.HTMLAttributes<HTMLTableElement> {
  columns: TableColumn<T>[];
  data: T[];
  isLoading?: boolean;
  error?: string | null;
  emptyMessage?: string;
}

export function Table<T>({
  className,
  columns,
  data,
  isLoading = false,
  error = null,
  emptyMessage = 'No matching records found.',
  ...props
}: TableProps<T>) {

  if (error) {
    return (
      <Card error={error} className="my-2" />
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-gray-100 shadow-glass bg-white/70 backdrop-blur-md">
      <table className={cn('w-full border-collapse text-left text-sm', className)} {...props}>
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/50">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase select-none',
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100/50">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, rIdx) => (
              <tr key={rIdx} className="animate-pulse">
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded-md w-3/4" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-400 font-medium">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-primary-50/20 transition-colors"
              >
                {columns.map((col) => (
                  <td key={col.key} className={cn('px-6 py-4 text-gray-700 font-normal', col.className)}>
                    {col.render ? col.render(row, rIdx) : (row as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

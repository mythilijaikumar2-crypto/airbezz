import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

export interface ExpandableTableColumn<T> {
  key: string;
  header: string;
  render?: (row: T, index: number) => React.ReactNode;
  className?: string;
}

export interface ExpandableTableProps<T> extends React.HTMLAttributes<HTMLTableElement> {
  columns: ExpandableTableColumn<T>[];
  data: T[];
  isLoading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  renderExpandedRow: (row: T, index: number) => React.ReactNode;
  isRowExpandable?: (row: T) => boolean;
  rowKey: (row: T) => string;
}

export function ExpandableTable<T>({
  className,
  columns,
  data,
  isLoading = false,
  error = null,
  emptyMessage = 'No matching records found.',
  renderExpandedRow,
  isRowExpandable = () => true,
  rowKey,
  ...props
}: ExpandableTableProps<T>) {
  // Track expanded row keys
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  const toggleRow = (key: string) => {
    setExpandedRows((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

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
            {/* Expansion control header */}
            <th className="px-4 py-4 w-12 text-center" />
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
            Array.from({ length: 4 }).map((_, rIdx) => (
              <tr key={rIdx} className="animate-pulse">
                <td className="px-4 py-4 text-center">
                  <div className="h-4 w-4 bg-gray-100 rounded mx-auto" />
                </td>
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded-md w-3/4" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-gray-400 font-medium">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rIdx) => {
              const key = rowKey(row);
              const isExpanded = !!expandedRows[key];
              const expandable = isRowExpandable(row);

              return (
                <React.Fragment key={key}>
                  <tr
                    onClick={() => expandable && toggleRow(key)}
                    className={cn(
                      'transition-colors duration-200 select-none border-b border-gray-100/50',
                      expandable ? 'cursor-pointer hover:bg-primary-50/10' : '',
                      isExpanded ? 'bg-primary-50/10' : ''
                    )}
                  >
                    {/* Expand/Collapse Toggle Button Cell */}
                    <td className="px-4 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                      {expandable ? (
                        <button
                          onClick={() => toggleRow(key)}
                          className={cn(
                            'p-1.5 rounded-xl border border-gray-100 hover:border-primary-100 hover:bg-primary-50/50 text-gray-400 hover:text-primary-600 transition-all cursor-pointer outline-hidden flex items-center justify-center',
                            isExpanded ? 'bg-primary-50 text-primary-600 border-primary-100' : ''
                          )}
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? 'Collapse row' : 'Expand row'}
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 stroke-[2.5]" />
                          ) : (
                            <ChevronDown className="h-4 w-4 stroke-[2.5]" />
                          )}
                        </button>
                      ) : null}
                    </td>

                    {/* Columns Cells */}
                    {columns.map((col) => (
                      <td key={col.key} className={cn('px-6 py-4 text-gray-700 font-normal', col.className)}>
                        {col.render ? col.render(row, rIdx) : (row as any)[col.key]}
                      </td>
                    ))}
                  </tr>

                  {/* Expanded Shipment Details row */}
                  <tr>
                    <td colSpan={columns.length + 1} className="p-0 border-none">
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ 
                              height: 'auto', 
                              opacity: 1,
                              transition: {
                                height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                                opacity: { duration: 0.25, delay: 0.05 }
                              }
                            }}
                            exit={{ 
                              height: 0, 
                              opacity: 0,
                              transition: {
                                height: { duration: 0.3, ease: 'easeInOut' },
                                opacity: { duration: 0.15 }
                              }
                            }}
                            className="overflow-hidden bg-gray-50/40 border-b border-gray-100/30"
                          >
                            <div className="px-6 py-4.5 border-l-4 border-primary-500">
                              {renderExpandedRow(row, rIdx)}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </td>
                  </tr>
                </React.Fragment>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

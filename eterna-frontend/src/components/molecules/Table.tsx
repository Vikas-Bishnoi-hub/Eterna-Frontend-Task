import React from 'react';
import { Button } from '@/components/atoms/Button';
import { Skeleton } from '@/components/atoms/Skeleton';
import { cn } from '@/lib/utils';

interface TableProps extends React.HTMLAttributes<HTMLDivElement> {
  columns: Array<{
    id: string;
    label: string;
    sortable?: boolean;
    width?: string;
  }>;
  rows: Array<Record<string, React.ReactNode>>;
  isLoading?: boolean;
  onSort?: (columnId: string) => void;
  onRowClick?: (rowIndex: number) => void;
  selectedRowIndex?: number;
}

/**
 * Data Table Molecule Component
 * Supports sorting, selection, and loading states
 * Performance: Virtualized rendering support ready
 */
const Table = React.memo(
  ({
    columns,
    rows,
    isLoading,
    onSort,
    onRowClick,
    selectedRowIndex,
    className,
    ...props
  }: TableProps) => {
    if (isLoading) {
      return (
        <div className={cn('space-y-2', className)} {...props}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} height={40} />
          ))}
        </div>
      );
    }

    return (
      <div className={cn('overflow-x-auto rounded-lg border border-gray-200', className)} {...props}>
        <table className="w-full border-collapse">
          {/* Header */}
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {columns.map((col) => (
                <th
                  key={col.id}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-900"
                  style={{ width: col.width }}
                >
                  <div className="flex items-center gap-2">
                    <span>{col.label}</span>
                    {col.sortable && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSort?.(col.id)}
                        className="h-6 w-6 p-0"
                        title={`Sort by ${col.label}`}
                      >
                        ↕️
                      </Button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                onClick={() => onRowClick?.(rowIndex)}
                className={cn(
                  'border-b border-gray-200 transition-colors duration-150',
                  onRowClick && 'cursor-pointer hover:bg-gray-50',
                  selectedRowIndex === rowIndex && 'bg-blue-50'
                )}
              >
                {columns.map((col) => (
                  <td key={col.id} className="px-6 py-4 text-sm text-gray-700">
                    {row[col.id]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {rows.length === 0 && (
          <div className="p-8 text-center text-gray-500">No data available</div>
        )}
      </div>
    );
  }
);

Table.displayName = 'Table';

export { Table };

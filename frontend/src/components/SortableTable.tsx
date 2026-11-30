import type { ReactNode } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";

export type Column<T> = {
  key: string;
  label: string;
  sortable: boolean;
  render?: (row: T) => ReactNode;
};

type SortableTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  sortBy: string;
  order: "asc" | "desc";
  onSort: (key: string) => void;
};

function SortableTable<T>({ columns, rows, sortBy, order, onSort }: SortableTableProps<T>) {
  if (rows.length === 0) {
    return <p className="p-4 text-center text-gray-500">No data found</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 font-medium text-gray-600">
                {column.sortable ? (
                  <button
                    onClick={() => onSort(column.key)}
                    className="flex items-center gap-1 hover:text-gray-900"
                  >
                    {column.label}
                    {sortBy === column.key && order === "asc" && <ArrowUp size={14} />}
                    {sortBy === column.key && order === "desc" && <ArrowDown size={14} />}
                  </button>
                ) : (
                  column.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t border-gray-100">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 text-gray-700">
                  {column.render ? column.render(row) : String((row as any)[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SortableTable;

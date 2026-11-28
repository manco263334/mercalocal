import type { GetHookContent } from "@/types/context";
import type { ReactNode } from "react";

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
  align?: "right";
}

interface DataTableProps<T> {
  caption: string;
  columns: Column<T>[];
  useHook: GetHookContent<T>;
  rowKey: (row: T) => string;
}

export function DataTable<T>({ caption, columns, useHook, rowKey }: DataTableProps<T>) {
  const { items: rows/*, isLoading, hasMore, loadMore*/ } = useHook();

  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table className="table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.header} scope="col" className={col.align === "right" ? "is-right" : undefined}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((col) => (
                <td key={col.header} className={col.align === "right" ? "is-right" : undefined}>
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

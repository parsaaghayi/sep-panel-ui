import React from "react";
import "./style.css";

export type TableColumnType<Row = Record<string, React.ReactNode>> = {
  key: string;
  header: React.ReactNode;
  /** Cell renderer; defaults to row[key]. */
  render?: (row: Row) => React.ReactNode;
  align?: "start" | "center" | "end";
  width?: number | string;
};

export type TablePropsType<Row = Record<string, React.ReactNode>> = {
  columns: TableColumnType<Row>[];
  rows: Row[];
  /** Stable row key extractor (defaults to index). */
  rowKey?: (row: Row, index: number) => React.Key;
  caption?: React.ReactNode;
  className?: string;
  /** Empty message shown (single spanning cell) when rows are empty. */
  emptyText?: React.ReactNode;
  striped?: boolean;
  hoverable?: boolean;
};

/**
 * Semantic data table (Figma: Table). Uses native table elements so screen
 * readers get header associations for free; aligns logically (mirrors RTL).
 */
function Table<Row = Record<string, React.ReactNode>>({
  columns,
  rows,
  rowKey,
  caption,
  className,
  emptyText = "داده‌ای یافت نشد",
  striped = true,
  hoverable = true,
}: TablePropsType<Row>) {
  return (
    <div className={`table-wrap ${className ? className : ""}`.trim()}>
      <table className={`table ${striped ? "table-striped" : ""} ${hoverable ? "table-hoverable" : ""}`.trim()}>
        {caption ? <caption className="table-caption">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`table-th table-align-${column.align ?? "start"}`}
                style={column.width !== undefined ? { width: column.width } : undefined}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="table-empty" colSpan={columns.length}>
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => (
              <tr key={rowKey ? rowKey(row, rowIndex) : rowIndex}>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`table-td table-align-${column.align ?? "start"}`}
                  >
                    {column.render ? column.render(row) : (row as Record<string, React.ReactNode>)[column.key]}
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

Table.displayName = "Table";

export default Table;

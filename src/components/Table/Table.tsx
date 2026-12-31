import React, { useId, useState } from "react";
import Checkbox from "../Checkbox/Checkbox";
import Lozenge, { type LozengePropsType } from "../Lozenge/Lozenge";
import ChevronUp from "../../images/figma-icons/global/chevron-up.svg";
import ChevronDown from "../../images/figma-icons/global/chevron-down.svg";
import "./style.css";

export type TableSort = { key: string; direction: "ascending" | "descending" };

export type TableSelection<Row> = {
  selectedKeys: readonly React.Key[];
  onChange: (selectedKeys: React.Key[]) => void;
  getRowLabel?: (row: Row, index: number) => string;
  selectAllLabel?: string;
};

export type TableCell =
  | { kind: "date"; locale?: string; options?: Intl.DateTimeFormatOptions }
  | { kind: "status"; color?: LozengePropsType["color"] }
  | { kind: "icon" };

export type TableColumnType<Row = Record<string, React.ReactNode>> = {
  key: string;
  header: React.ReactNode;
  /** Cell renderer; defaults to row[key]. */
  render?: (row: Row) => React.ReactNode;
  align?: "start" | "center" | "end";
  width?: number | string;
  sortable?: boolean;
  compare?: (a: Row, b: Row) => number;
  cell?: TableCell;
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
  sort?: TableSort | null;
  defaultSort?: TableSort | null;
  onSortChange?: (sort: TableSort) => void;
  selection?: TableSelection<Row>;
};

function renderCell<Row>(column: TableColumnType<Row>, row: Row) {
  const content = column.render ? column.render(row) : (row as Record<string, unknown>)[column.key];
  if (column.cell?.kind === "date" && content instanceof Date && !Number.isNaN(content.getTime())) {
    return <time dateTime={content.toISOString()}>{new Intl.DateTimeFormat(column.cell.locale, column.cell.options).format(content)}</time>;
  }
  if (content instanceof Date) return content.toString();
  if (column.cell?.kind === "status") return <Lozenge color={column.cell.color}>{content as React.ReactNode}</Lozenge>;
  if (column.cell?.kind === "icon") return <span className="table-iconCell">{content as React.ReactNode}</span>;
  return content as React.ReactNode;
}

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
  sort,
  defaultSort = null,
  onSortChange,
  selection,
}: TablePropsType<Row>) {
  const id = useId();
  const [uncontrolledSort, setUncontrolledSort] = useState(defaultSort);
  const currentSort = sort === undefined ? uncontrolledSort : sort;
  const rowEntries = rows.map((row, index) => ({ row, index, key: rowKey?.(row, index) ?? index }));
  const compare = columns.find((column) => column.key === currentSort?.key)?.compare;
  if (compare && currentSort) {
    const order = currentSort.direction === "ascending" ? 1 : -1;
    rowEntries.sort((a, b) => order * compare(a.row, b.row));
  }
  const selected = new Set(selection?.selectedKeys);
  const visibleKeys = new Set(rowEntries.map(({ key }) => key));
  const selectedCount = rowEntries.filter(({ key }) => selected.has(key)).length;
  const allSelected = rowEntries.length > 0 && selectedCount === rowEntries.length;
  const toggleSort = (key: string) => {
    const next: TableSort = {
      key,
      direction: currentSort?.key === key && currentSort.direction === "ascending" ? "descending" : "ascending",
    };
    if (sort === undefined) setUncontrolledSort(next);
    onSortChange?.(next);
  };

  return (
    <div className={`table-wrap ${className ? className : ""}`.trim()}>
      <table className={`table ${striped ? "table-striped" : ""} ${hoverable ? "table-hoverable" : ""}`.trim()}>
        {caption ? <caption className="table-caption">{caption}</caption> : null}
        <thead>
          <tr>
            {selection ? (
              <th scope="col" className="table-th table-selection">
                <Checkbox
                  id={`${id}-all`}
                  label={<span className="table-srOnly">{selection.selectAllLabel ?? "انتخاب همهٔ ردیف‌ها"}</span>}
                  checked={allSelected}
                  indeterminate={selectedCount > 0 && !allSelected}
                  disabled={rowEntries.length === 0}
                  onChange={() => selection.onChange(allSelected
                    ? [...selected].filter((key) => !visibleKeys.has(key))
                    : [...new Set([...selected, ...visibleKeys])])}
                />
              </th>
            ) : null}
            {columns.map((column) => {
              const direction = currentSort?.key === column.key ? currentSort.direction : undefined;
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={direction}
                  className={`table-th table-align-${column.align ?? "start"}`}
                  style={column.width !== undefined ? { width: column.width } : undefined}
                >
                  {column.sortable || column.compare ? (
                    <button className="table-sort" type="button" onClick={() => toggleSort(column.key)}>
                      {column.header}
                      <span className="table-sortIcon" aria-hidden="true">
                        {direction !== "descending" ? <img src={ChevronUp} alt="" /> : null}
                        {direction !== "ascending" ? <img src={ChevronDown} alt="" /> : null}
                      </span>
                    </button>
                  ) : column.header}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="table-empty" colSpan={Math.max(1, columns.length + Number(Boolean(selection)))}>
                {emptyText}
              </td>
            </tr>
          ) : (
            rowEntries.map(({ row, index, key }) => (
              <tr key={key} data-selected={selection && selected.has(key) ? "true" : undefined}>
                {selection ? (
                  <td className="table-td table-selection">
                    <Checkbox
                      id={`${id}-row-${index}`}
                      label={<span className="table-srOnly">{selection.getRowLabel?.(row, index) ?? `انتخاب ردیف ${index + 1}`}</span>}
                      checked={selected.has(key)}
                      onChange={() => selection.onChange(selected.has(key)
                        ? [...selected].filter((item) => item !== key)
                        : [...selected, key])}
                    />
                  </td>
                ) : null}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`table-td table-align-${column.align ?? "start"}`}
                  >
                    {renderCell(column, row)}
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

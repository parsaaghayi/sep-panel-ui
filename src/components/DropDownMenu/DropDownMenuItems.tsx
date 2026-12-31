import React, { useId } from "react";
import "./style.css";

export type DropDownMenuItem = {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
};

export type DropDownMenuItemsPropsType = {
  items: readonly DropDownMenuItem[];
  className?: string;
} & (
  | {
      kind: "checkbox";
      label: React.ReactNode;
      value: readonly string[];
      onChange: (value: string[]) => void;
    }
  | {
      kind: "radio";
      label: React.ReactNode;
      value: string | null;
      onChange: (value: string) => void;
    }
  | { kind: "export"; label?: React.ReactNode; onSelect: (value: string) => void }
);

const DropDownMenuItems: React.FC<DropDownMenuItemsPropsType> = (props) => {
  const name = useId();
  const itemContent = (item: DropDownMenuItem) => (
    <>
      {item.icon != null ? (
        <span className="DropDownMenu-itemIcon" aria-hidden="true">
          {item.icon}
        </span>
      ) : null}
      <span>{item.label}</span>
    </>
  );
  return (
    <fieldset className={`DropDownMenu-items ${props.className ?? ""}`.trim()}>
      {props.label != null ? (
        <legend className="DropDownMenu-itemsTitle">{props.label}</legend>
      ) : null}
      {props.items.map((item) =>
        props.kind === "export" ? (
          <button
            key={item.value}
            type="button"
            className="DropDownMenu-item"
            disabled={item.disabled}
            onClick={() => props.onSelect(item.value)}
          >
            {itemContent(item)}
          </button>
        ) : (
          <label key={item.value} className="DropDownMenu-item">
            <input
              type={props.kind}
              name={name}
              value={item.value}
              disabled={item.disabled}
              checked={
                props.kind === "radio"
                  ? props.value === item.value
                  : props.value.includes(item.value)
              }
              onChange={(event) => {
                if (props.kind === "radio") props.onChange(item.value);
                else
                  props.onChange(
                    event.currentTarget.checked
                      ? [...props.value, item.value]
                      : props.value.filter((value) => value !== item.value),
                  );
              }}
            />
            {itemContent(item)}
          </label>
        ),
      )}
    </fieldset>
  );
};

export default DropDownMenuItems;

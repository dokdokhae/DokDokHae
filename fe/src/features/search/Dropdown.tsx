import "./dropdown.css";
import DownIcon from "../../assets/icons/arrow_drop_down_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";
import UpIcon from "../../assets/icons/arrow_drop_up_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";

import { useState } from "react";

export interface DropdownItem {
  label: string;
  value: string;
}

export interface DropdownProps {
  items?: DropdownItem[];
}

export const Dropdown = ({ items }: DropdownProps) => {

  const [selected, setSelected] = useState<DropdownItem | null>(
    items && items.length > 0 ? items[0] : null
  );

  const [open, setOpen] = useState(false);

  const handleSelect = (item: DropdownItem) => {
    setSelected(item);
    setOpen(false);
    // API 호출
    // fetch(`/api/data?category=${item.value}`);
  };


  return (
    <div className="dropdown-container">
      <button
        className={["dropdown-button p1", open ? "open" : ""].join(" ")}
        onClick={() => setOpen((prev) => !prev)}
      >
        {selected?.label} {open ? <UpIcon /> : <DownIcon />}
      </button>
      {open && (
        <div className={["dropdown-menu", open ? "open" : ""].join(" ")}>
          {items && items.map((item) => (
            <div
              className="dropdown-item p1"
              key={item.value}
              onClick={() => {
                handleSelect(item);
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
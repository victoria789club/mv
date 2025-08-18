import React from "react";

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
  label?: string;
}

const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label }) => {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{label ?? (checked ? "ON" : "OFF")}</span>
    </label>
  );
};

export default Toggle;
import React from 'react'
import React from "react";
import "./toggle.css";

const ToggleSwitch = ({ label, toggled, onClick }) => {
  // Use toggled prop directly. No internal state needed for controlled component.

  const callback = () => {
    onClick(!toggled);
  };

  return (
    <label>
      <input
        className="toggleSwitchInput"
        type="checkbox"
        checked={!!toggled} // Ensure boolean
        onChange={callback} // Use onChange for checkboxes
      />
      <span className="toggleSwitch"></span>
    </label>
  );
};

export default ToggleSwitch;

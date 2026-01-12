import { Checkbox, FormControlLabel } from "@mui/material";
import React from "react";

interface RememberCheckboxProps {
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const RememberCheckbox: React.FC<RememberCheckboxProps> = ({
  checked,
  onChange,
}) => {
  return (
    <FormControlLabel
      control={<Checkbox checked={checked} onChange={onChange} />}
      label="Remember me"
    />
  );
};

export default RememberCheckbox;

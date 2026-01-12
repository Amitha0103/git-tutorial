import { IconButton } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import React from "react";

interface PasswordToggleIconProps {
  show: boolean;
  onClick: () => void;
}

const PasswordToggleIcon: React.FC<PasswordToggleIconProps> = ({
  show,
  onClick,
}) => {
  return (
    <IconButton onClick={onClick} edge="end">
      {show ? <VisibilityOff /> : <Visibility />}
    </IconButton>
  );
};

export default PasswordToggleIcon;


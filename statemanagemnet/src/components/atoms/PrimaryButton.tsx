import { Button } from "@mui/material";
import React from "react";

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick: () => void;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  onClick,
}) => {
  return (
    <Button
      fullWidth
      variant="contained"
      onClick={onClick}
      sx={{ mt: 2 }}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;

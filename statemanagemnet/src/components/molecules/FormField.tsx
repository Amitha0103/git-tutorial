import { Box } from "@mui/material";
import React from "react";

interface FormFieldProps {
  children: React.ReactNode;
}

const FormField: React.FC<FormFieldProps> = ({ children }) => {
  return <Box mb={2}>{children}</Box>;
};

export default FormField;

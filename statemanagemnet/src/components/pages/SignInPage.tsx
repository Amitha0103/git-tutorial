import React from "react";
import { Box } from "@mui/material";
import SignInForm from "../organisms/SignInForm";

const SignInPage: React.FC = () => {
  return (
    <Box
      minHeight="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      bgcolor="#F5F7FB"
    >
      <SignInForm />
    </Box>
  );
};

export default SignInPage;

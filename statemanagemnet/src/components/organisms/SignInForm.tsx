import React, { useState, useEffect } from "react";
import { Paper, Typography } from "@mui/material";
import TextInput from "../atoms/TextInput";
import PrimaryButton from "../atoms/PrimaryButton";
import RememberCheckbox from "../atoms/RememberCheckbox";
import PasswordToggleIcon from "../atoms/PasswordToggleIcon";
import FormField from "../molecules/FormField";

import { SIGN_IN_TEXT } from "../../utils/signInTexts";
import { VALIDATION_PATTERNS } from "../../utils/validationPatterns";


interface Errors {
  email?: string;
  password?: string;
}

const SignInForm: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errors, setErrors] = useState<Errors>({});

  // 🔹 Load remembered email
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");

    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const validate = (): boolean => {
    const newErrors: Errors = {};

    // Email validation
    if (!email) newErrors.email = SIGN_IN_TEXT.errors.emailRequired;
    else if (!VALIDATION_PATTERNS.email.test(email))
      newErrors.email = SIGN_IN_TEXT.errors.emailInvalid;

    // Password validation
    if (!password) {
      newErrors.password = SIGN_IN_TEXT.errors.passwordRequired;
    } else if (password.length < 6) {
      newErrors.password = SIGN_IN_TEXT.errors.passwordLength;
    } else if (!VALIDATION_PATTERNS.passwordUppercase.test(password)) {
      newErrors.password = SIGN_IN_TEXT.errors.passwordUppercase;
    } else if (!VALIDATION_PATTERNS.passwordNumber.test(password)) {
      newErrors.password = SIGN_IN_TEXT.errors.passwordNumber;
    } else if (!VALIDATION_PATTERNS.passwordSpecial.test(password)) {
      newErrors.password = SIGN_IN_TEXT.errors.passwordSpecial;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (): void => {
    if (!validate()) return;

    if (rememberMe) {
      localStorage.setItem("rememberedEmail", email);
    } else {
      localStorage.removeItem("rememberedEmail");
    }

    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Remember Me:", rememberMe);
  };

  return (
    <Paper elevation={3} sx={{ p: 4, width: 360 }}>
      <Typography variant="h5" mb={2}>
        {SIGN_IN_TEXT.title}
      </Typography>

      <FormField>
        <TextInput
          label={SIGN_IN_TEXT.labels.email}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={!!errors.email}
          helperText={errors.email}
        />
      </FormField>

      <FormField>
        <TextInput
          label={SIGN_IN_TEXT.labels.password}
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={!!errors.password}
          helperText={errors.password}
          endAdornment={
            <PasswordToggleIcon
              show={showPassword}
              onClick={() => setShowPassword(!showPassword)}
            />
          }
        />
      </FormField>

      <RememberCheckbox
        checked={rememberMe}
        onChange={(e) => setRememberMe(e.target.checked)}
      />

      <PrimaryButton onClick={handleSubmit}>
        {SIGN_IN_TEXT.title}
      </PrimaryButton>
    </Paper>
  );
};

export default SignInForm;

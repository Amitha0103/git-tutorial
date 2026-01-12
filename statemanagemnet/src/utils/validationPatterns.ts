export const VALIDATION_PATTERNS = {
  email:
    /^(?!.*\.\.)(?!.*\.$)(?!.*\.@)(?!.*@\.)[a-zA-Z0-9]+([._%+-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+([.-]?[a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/,

  passwordUppercase: /[A-Z]/,
  passwordNumber: /[0-9]/,
  passwordSpecial: /[!@#$%^&*]/,
};

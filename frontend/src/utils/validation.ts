export function validateName(name: string): string {
  if (name.length < 20 || name.length > 60) {
    return "Name must be between 20 and 60 characters";
  }
  return "";
}

export function validateEmail(email: string): string {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Invalid email address";
  }
  return "";
}

export function validateAddress(address: string): string {
  if (address.length > 400) {
    return "Address must be max 400 characters";
  }
  return "";
}

export function validatePassword(password: string): string {
  if (password.length < 8 || password.length > 16) {
    return "Password must be between 8 and 16 characters";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must include at least one uppercase letter";
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Password must include at least one special character";
  }
  return "";
}

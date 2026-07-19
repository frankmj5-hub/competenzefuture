export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidItalianPhone(value: string): boolean {
  const cleaned = value.replace(/[\s()-]/g, "");
  return /^(\+39)?3\d{8,9}$/.test(cleaned) || /^(\+39)?0\d{6,10}$/.test(cleaned);
}

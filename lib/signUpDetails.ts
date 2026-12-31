import { DEPARTMENTS } from "./profile";
import type { AuthError, SignUpField } from "./types";

export const MIN_PASSWORD = 8;

/** Turns Arabic digits into 0-9 and drops spaces, dashes and brackets. */
export const cleanPhone = (value: string) =>
  value
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[\s()\u200e\u200f-]/g, "");

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Yesterday, the latest date of birth the database accepts. */
export const lastBirthDate = () => new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);

function isPastDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return false;
  return value >= "1900-01-01" && value <= lastBirthDate();
}

export type SignUpValues = Record<Exclude<SignUpField, "password">, string>;

export function checkSignUp(values: SignUpValues, password: string) {
  const errors: Partial<Record<SignUpField, AuthError>> = {};
  if (!values.name || values.name.length > 100) errors.name = "name";
  if (!isEmail(values.email)) errors.email = "email";
  if (password.length < MIN_PASSWORD) errors.password = "password";
  if (!(DEPARTMENTS as string[]).includes(values.department)) errors.department = "department";
  if (!isPastDate(values.dob)) errors.dob = "dob";
  if (!/^\+?\d{8,15}$/.test(cleanPhone(values.phone))) errors.phone = "phone";
  return errors;
}

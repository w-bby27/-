"use client";

import { useFormStatus } from "react-dom";
import { BUTTON } from "./buttonStyles";

type Props = { label: string; busyLabel: string; look?: keyof typeof BUTTON };

export function SubmitButton({ label, busyLabel, look = "main" }: Props) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={BUTTON[look]}>
      {pending ? busyLabel : label}
    </button>
  );
}

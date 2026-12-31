import type { Lang } from "@/lib/types";
import { FIELD_STYLE, FieldNote } from "./TextField";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  kind?: "text" | "area" | "number" | "date" | "url";
  /** The language typed in this box, which also sets its direction. */
  textLang?: Lang;
  hint?: string;
  error?: string;
};

/** A labelled box whose text is kept by the form around it. */
export function ValueField({
  id,
  label,
  value,
  onChange,
  kind = "text",
  textLang,
  hint,
  error,
}: Props) {
  const note = error ?? hint;
  const shared = {
    id,
    value,
    lang: textLang,
    dir: textLang ? (textLang === "ar" ? "rtl" : "ltr") : kind === "url" ? "ltr" : undefined,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": note ? `${id}-note` : undefined,
  };
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
      </label>
      {kind === "area" ? (
        <textarea
          {...shared}
          rows={4}
          onChange={(event) => onChange(event.target.value)}
          className={`${FIELD_STYLE} block py-2`}
        />
      ) : (
        <input
          {...shared}
          type={kind === "date" ? "date" : "text"}
          inputMode={kind === "number" ? "numeric" : kind === "url" ? "url" : undefined}
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
          className={`${FIELD_STYLE} ${textLang ? "" : "rtl:text-right"}`}
        />
      )}
      {note && <FieldNote id={`${id}-note`} text={note} isError={Boolean(error)} />}
    </div>
  );
}

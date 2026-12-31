type Props = {
  label: string;
  name: string;
  type?: "text" | "email" | "password" | "date" | "tel";
  autoComplete: string;
  defaultValue?: string;
  hint?: string;
  error?: string;
  max?: string;
  minLength?: number;
};

export const FIELD_STYLE =
  "min-h-12 w-full min-w-0 rounded-md border bg-surface px-3 aria-invalid:border-stop border-muted";

/** A labelled input with an optional hint and error. Emails and numbers read left to right. */
export function TextField({ label, name, type = "text", hint, error, ...input }: Props) {
  const note = error ?? hint;
  return (
    <div className="min-w-0">
      <label htmlFor={name} className="mb-1 block font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        dir={type === "email" || type === "tel" || type === "password" ? "ltr" : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${name}-note` : undefined}
        className={`${FIELD_STYLE} rtl:text-right`}
        {...input}
      />
      {note && <FieldNote id={`${name}-note`} text={note} isError={Boolean(error)} />}
    </div>
  );
}

export function FieldNote({ id, text, isError }: { id: string; text: string; isError: boolean }) {
  return (
    <p id={id} className={`mt-1 text-sm ${isError ? "font-medium text-stop" : "text-muted"}`}>
      {text}
    </p>
  );
}

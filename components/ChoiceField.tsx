import { FIELD_STYLE, FieldNote } from "./TextField";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  /** Shown first when nothing is chosen yet. Leave out when there is always a choice. */
  emptyLabel?: string;
  error?: string;
};

/** A labelled list whose choice is kept by the form around it. */
export function ChoiceField({ id, label, value, onChange, options, emptyLabel, error }: Props) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-note` : undefined}
        className={FIELD_STYLE}
      >
        {emptyLabel && <option value="">{emptyLabel}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <FieldNote id={`${id}-note`} text={error} isError />}
    </div>
  );
}

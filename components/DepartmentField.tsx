import { getDictionary } from "@/lib/i18n";
import { DEPARTMENTS } from "@/lib/profile";
import type { Lang } from "@/lib/types";
import { FIELD_STYLE, FieldNote } from "./TextField";

type Props = { lang: Lang; defaultValue: string; error?: string };

export function DepartmentField({ lang, defaultValue, error }: Props) {
  const t = getDictionary(lang);
  return (
    <div className="min-w-0">
      <label htmlFor="department" className="mb-1 block font-medium">
        {t.auth.department}
      </label>
      <select
        // Starts again from the chosen value after the form is sent back with errors.
        key={defaultValue}
        id="department"
        name="department"
        required
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "department-note" : undefined}
        className={FIELD_STYLE}
      >
        <option value="">{t.auth.choose}</option>
        {DEPARTMENTS.map((department) => (
          <option key={department} value={department}>
            {t.departments[department]}
          </option>
        ))}
      </select>
      {error && <FieldNote id="department-note" text={error} isError />}
    </div>
  );
}

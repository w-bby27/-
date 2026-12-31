import type { LinkValues } from "@/lib/documentDetails";
import { RELATION_KINDS } from "@/lib/documents";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { BUTTON } from "./buttonStyles";
import { ChoiceField } from "./ChoiceField";

type Props = {
  lang: Lang;
  index: number;
  link: LinkValues;
  targets: { value: string; label: string }[];
  onChange: (name: keyof LinkValues, value: string) => void;
  onRemove: () => void;
  errorFor: (name: string) => string | undefined;
};

/** One link, such as "Amends" and the document it amends. */
export function LinkFields({ lang, index, link, targets, onChange, onRemove, errorFor }: Props) {
  const { manage, relations } = getDictionary(lang);
  const bind = (name: keyof LinkValues) => ({
    id: `links.${index}.${name}`,
    value: link[name],
    onChange: (value: string) => onChange(name, value),
    error: errorFor(`links.${index}.${name}`),
  });
  return (
    <div className="grid items-start gap-4 border-b border-line pb-5 last:border-b-0 last:pb-0 sm:grid-cols-[12rem_minmax(0,1fr)_auto]">
      <ChoiceField
        {...bind("kind")}
        label={manage.linkKind}
        options={RELATION_KINDS.map((kind) => ({ value: kind, label: relations[kind] }))}
      />
      <ChoiceField
        {...bind("to")}
        label={manage.linkTo}
        emptyLabel={manage.choose}
        options={targets}
      />
      <button
        type="button"
        onClick={onRemove}
        className={`${BUTTON.dangerPlain} justify-self-start sm:mt-7`}
      >
        {manage.remove}
      </button>
    </div>
  );
}

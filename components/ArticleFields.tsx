import type { ArticleValues } from "@/lib/documentDetails";
import { getDictionary } from "@/lib/i18n";
import type { DocType, Lang } from "@/lib/types";
import { articleLabel } from "./articleLabel";
import { BUTTON } from "./buttonStyles";
import { ValueField } from "./ValueField";

type Props = {
  lang: Lang;
  type: DocType;
  index: number;
  article: ArticleValues;
  onChange: (name: keyof ArticleValues, value: string) => void;
  onRemove: () => void;
  onMoveUp: () => void;
  errorFor: (name: string) => string | undefined;
};

/** One article or clause, in both languages. */
export function ArticleFields({
  lang,
  type,
  index,
  article,
  onChange,
  onRemove,
  onMoveUp,
  errorFor,
}: Props) {
  const { manage } = getDictionary(lang);
  const label = articleLabel(type, index, lang);
  const bind = (name: keyof ArticleValues) => ({
    id: `articles.${index}.${name}`,
    value: article[name],
    onChange: (value: string) => onChange(name, value),
    error: errorFor(`articles.${index}.${name}`),
  });

  return (
    <fieldset className="min-w-0 rounded-md border border-line p-4">
      <legend className="px-2 font-display font-semibold">{label}</legend>
      <div className="grid gap-5 md:grid-cols-2">
        <ValueField
          {...bind("title_ar")}
          label={`${manage.articleTitle} ${manage.inArabic}`}
          textLang="ar"
        />
        <ValueField
          {...bind("title_en")}
          label={`${manage.articleTitle} ${manage.inEnglish}`}
          textLang="en"
        />
        <ValueField
          {...bind("body_ar")}
          label={`${manage.articleText} ${manage.inArabic}`}
          kind="area"
          textLang="ar"
        />
        <ValueField
          {...bind("body_en")}
          label={`${manage.articleText} ${manage.inEnglish}`}
          kind="area"
          textLang="en"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {index > 0 && (
          <button
            type="button"
            onClick={onMoveUp}
            aria-label={`${manage.moveUp}: ${label}`}
            className={BUTTON.plain}
          >
            {manage.moveUp}
          </button>
        )}
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${manage.remove}: ${label}`}
          className={BUTTON.dangerPlain}
        >
          {manage.remove}
        </button>
      </div>
    </fieldset>
  );
}

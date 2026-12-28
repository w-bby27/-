import { circulars } from "./data/circulars";
import { decisions } from "./data/decisions";
import { laws } from "./data/laws";
import type { DocType, LegalDoc, RelationKind, Status, Topic } from "./types";

export const DOC_TYPES: DocType[] = ["laws", "circulars", "decisions"];
export const TOPICS: Topic[] = ["labour", "business", "digital", "environment", "health"];
export const STATUSES: Status[] = ["active", "amended", "repealed"];

export const isDocType = (value: string): value is DocType =>
  (DOC_TYPES as string[]).includes(value);

/** Every document, newest first. */
export const documents: LegalDoc[] = [...laws, ...circulars, ...decisions].sort((a, b) =>
  b.issued.localeCompare(a.issued),
);

export const slugOf = (doc: LegalDoc) => `${doc.number}-${doc.year}`;
export const keyOf = (doc: LegalDoc) => `${doc.type}/${slugOf(doc)}`;

const byKey = new Map(documents.map((doc) => [keyOf(doc), doc]));

export const findDocument = (type: string, slug: string) => byKey.get(`${type}/${slug}`);

export const documentsOfType = (type: DocType) => documents.filter((doc) => doc.type === type);

export type Relation = { kind: RelationKind; reverse: boolean; doc: LegalDoc };

/** Links written on this document, plus links other documents make to it. */
export function relationsOf(doc: LegalDoc): Relation[] {
  const forward = (doc.relations ?? []).map(({ kind, to }) => {
    const target = byKey.get(to);
    if (!target) throw new Error(`${keyOf(doc)} points to missing document ${to}`);
    return { kind, reverse: false, doc: target };
  });
  const backward = documents.flatMap((other) =>
    (other.relations ?? [])
      .filter(({ to }) => to === keyOf(doc))
      .map(({ kind }) => ({ kind, reverse: true, doc: other })),
  );
  return [...forward, ...backward];
}

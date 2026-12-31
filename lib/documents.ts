import type { DocType, Issuer, LegalDoc, RelationKind, Status, Topic } from "./types";

export const DOC_TYPES: DocType[] = ["laws", "circulars", "decisions"];
export const TOPICS: Topic[] = ["labour", "business", "digital", "environment", "health"];
export const STATUSES: Status[] = ["active", "amended", "repealed"];

export const ISSUERS: Issuer[] = [
  "legislative_council",
  "labour_authority",
  "licensing_authority",
  "digital_authority",
  "environment_authority",
  "health_authority",
];
export const RELATION_KINDS: RelationKind[] = ["explains", "implements", "amends", "repeals"];

export const isDocType = (value: string): value is DocType =>
  (DOC_TYPES as string[]).includes(value);

type Reference = Pick<LegalDoc, "type" | "number" | "year" | "issuer">;

/** Two authorities can use the same number in a year, so the address names the authority. */
export const slugOf = (doc: Reference) =>
  `${doc.number}-${doc.year}-${doc.issuer.replaceAll("_", "-")}`;
export const keyOf = (doc: Reference) => `${doc.type}/${slugOf(doc)}`;

export const findDocument = (documents: LegalDoc[], type: string, slug: string) =>
  documents.find((doc) => keyOf(doc) === `${type}/${slug}`);

/** Matches for an older address without the authority, such as "12-2024". */
export const findByNumber = (documents: LegalDoc[], type: string, slug: string) =>
  documents.filter((doc) => doc.type === type && `${doc.number}-${doc.year}` === slug);

export type Relation = { kind: RelationKind; reverse: boolean; doc: LegalDoc };

/** Links written on this document, plus links other documents make to it. */
export function relationsOf(doc: LegalDoc, documents: LegalDoc[]): Relation[] {
  const key = keyOf(doc);
  const forward = doc.relations.flatMap(({ kind, to }) => {
    const target = documents.find((other) => keyOf(other) === to);
    return target ? [{ kind, reverse: false, doc: target }] : [];
  });
  const backward = documents.flatMap((other) =>
    other.relations
      .filter(({ to }) => to === key)
      .map(({ kind }) => ({ kind, reverse: true, doc: other })),
  );
  return [...forward, ...backward];
}

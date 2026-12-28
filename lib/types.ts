export type Lang = "ar" | "en";
export type Text = Record<Lang, string>;

export type DocType = "laws" | "circulars" | "decisions";
export type Status = "active" | "amended" | "repealed";
export type Topic = "labour" | "business" | "digital" | "environment" | "health";
export type RelationKind = "explains" | "implements" | "amends" | "repeals";

export type Article = { title: Text; body: Text };

export type LegalDoc = {
  type: DocType;
  number: number;
  year: number;
  topic: Topic;
  status: Status;
  title: Text;
  summary: Text;
  issuer: Text;
  /** ISO dates, e.g. 2024-05-12 */
  issued: string;
  effective: string;
  articles: Article[];
  relations?: { kind: RelationKind; to: string }[];
};

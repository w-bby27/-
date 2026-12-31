export type Lang = "ar" | "en";
export type Text = Record<Lang, string>;

export type DocType = "laws" | "circulars" | "decisions";
export type Status = "active" | "amended" | "repealed";
export type Topic = "labour" | "business" | "digital" | "environment" | "health";
export type Issuer =
  | "legislative_council"
  | "labour_authority"
  | "licensing_authority"
  | "digital_authority"
  | "environment_authority"
  | "health_authority";
export type Department =
  | "legal_affairs"
  | "human_resources"
  | "finance"
  | "information_technology"
  | "public_services"
  | "administration";
export type SignUpField = "name" | "email" | "password" | "department" | "dob" | "phone";
export type AuthError =
  | SignUpField
  | "wrong"
  | "unconfirmed"
  | "taken"
  | "weak"
  | "tooMany"
  | "failed";
export type RelationKind = "explains" | "implements" | "amends" | "repeals";

export type Article = { title: Text; body: Text };

export type LegalDoc = {
  id: number;
  type: DocType;
  number: number;
  year: number;
  topic: Topic;
  status: Status;
  title: Text;
  summary: Text;
  issuer: Issuer;
  /** ISO dates, e.g. 2024-05-12 */
  issued: string;
  effective: string;
  /** Web address of the original document, when there is one. */
  pdf: string | null;
  articles: Article[];
  /** "to" is the other document's key, see keyOf. */
  relations: { kind: RelationKind; to: string }[];
};

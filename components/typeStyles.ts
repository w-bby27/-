import type { DocType, Status } from "@/lib/types";

export const TYPE_TEXT: Record<DocType, string> = {
  laws: "text-law",
  circulars: "text-circular",
  decisions: "text-decision",
};

export const TYPE_BG: Record<DocType, string> = {
  laws: "bg-law",
  circulars: "bg-circular",
  decisions: "bg-decision",
};

export const STATUS_STYLE: Record<Status, string> = {
  active: "border-ok text-ok",
  amended: "border-warn text-warn",
  repealed: "border-stop text-stop",
};

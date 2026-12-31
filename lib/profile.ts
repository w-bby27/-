import type { Department } from "./types";

export const DEPARTMENTS: Department[] = [
  "legal_affairs",
  "human_resources",
  "finance",
  "information_technology",
  "public_services",
  "administration",
];

export type Profile = {
  full_name: string;
  department: Department;
  date_of_birth: string;
  phone: string;
  /** May add, change and delete documents. */
  can_edit: boolean;
};

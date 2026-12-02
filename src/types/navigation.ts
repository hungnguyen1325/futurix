export type SolutionIconKey = "enterprise" | "sme" | "ai" | "security";

export interface NavSubItem {
  label: string;
  href: string;
  description: string;
  badge?: string;
  icon: SolutionIconKey;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

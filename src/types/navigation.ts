export type NavIconKey =
  | "enterprise"
  | "sme"
  | "startup"
  | "ai"
  | "omnichannel"
  | "security"
  | "platform"
  | "analytics"
  | "api"
  | "connect"
  | "about"
  | "blog"
  | "docs"
  | "contact";

export interface NavSubItem {
  label: string;
  href: string;
  description: string;
  badge?: string;
  icon: NavIconKey;
}

export interface NavGroup {
  title: string;
  items: NavSubItem[];
}

export interface NavFeaturedCard {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface NavItem {
  label: string;
  href: string;
  groups?: NavGroup[];
  featured?: NavFeaturedCard;
}

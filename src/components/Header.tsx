"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import type { NavIconKey, NavItem, NavSubItem } from "@/types/navigation";

const NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", href: "/" },
  {
    label: "Giải pháp",
    href: "/giai-phap",
    groups: [
      {
        title: "Theo quy mô doanh nghiệp",
        items: [
          {
            label: "Enterprise",
            href: "/giai-phap/enterprise",
            description: "Kiến trúc riêng cho tập đoàn & chuỗi đa chi nhánh",
            badge: "Nổi bật",
            icon: "enterprise",
          },
          {
            label: "Doanh nghiệp SME",
            href: "/giai-phap/sme",
            description: "Triển khai nhanh, tối ưu chi phí vận hành",
            icon: "sme",
          },
          {
            label: "Startup & Tăng trưởng",
            href: "/giai-phap/startup",
            description: "Mở rộng linh hoạt theo tốc độ phát triển",
            icon: "startup",
          },
        ],
      },
      {
        title: "Theo công nghệ & nghiệp vụ",
        items: [
          {
            label: "AI & Tự động hóa",
            href: "/giai-phap/ai-automation",
            description: "Trợ lý AI và quy trình xử lý nghiệp vụ thông minh",
            badge: "Mới",
            icon: "ai",
          },
          {
            label: "Hợp kênh Omnichannel",
            href: "/giai-phap/omnichannel",
            description: "Đồng bộ bán hàng, kho vận và dữ liệu khách hàng",
            icon: "omnichannel",
          },
          {
            label: "Cloud & Bảo mật",
            href: "/giai-phap/cloud-security",
            description: "Hạ tầng đám mây hiệu năng cao, phân quyền chặt chẽ",
            icon: "security",
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Futurix Enterprise",
      title: "Giải pháp may đo cho doanh nghiệp lớn",
      description:
        "Đáp ứng tải cao, tùy biến sâu theo quy trình nội bộ và đồng hành triển khai 1-1.",
      highlights: [
        "Cam kết SLA 99.99% & hạ tầng riêng biệt",
        "Tích hợp ERP, CRM, SSO & hệ thống nội bộ",
        "Đội ngũ kỹ sư tư vấn triển khai chuyên trách",
      ],
      ctaLabel: "Nhận tư vấn Enterprise",
      ctaHref: "/giai-phap/enterprise",
    },
  },
  {
    label: "Sản phẩm",
    href: "/san-pham",
    groups: [
      {
        title: "Hệ sinh thái cốt lõi",
        items: [
          {
            label: "Futurix Core Platform",
            href: "/san-pham/core-platform",
            description: "Quản trị tập trung toàn bộ dữ liệu vận hành",
            icon: "platform",
          },
          {
            label: "Futurix Analytics BI",
            href: "/san-pham/analytics",
            description: "Báo cáo thời gian thực & dự báo bằng AI",
            badge: "AI",
            icon: "analytics",
          },
        ],
      },
      {
        title: "Mở rộng & Tích hợp",
        items: [
          {
            label: "Open API & Webhooks",
            href: "/san-pham/api",
            description: "Kết nối linh hoạt với phần mềm sẵn có",
            icon: "api",
          },
          {
            label: "Marketplace Kết nối",
            href: "/san-pham/integrations",
            description: "Hàng trăm cổng thanh toán, vận chuyển, kế toán",
            icon: "connect",
          },
        ],
      },
    ],
  },
  { label: "Bảng giá", href: "/bang-gia" },
  { label: "Khách hàng", href: "/khach-hang" },
  {
    label: "Thêm",
    href: "/ve-chung-toi",
    groups: [
      {
        title: "Tài nguyên & Hỗ trợ",
        items: [
          {
            label: "Về Futurix",
            href: "/ve-chung-toi",
            description: "Sứ mệnh, đội ngũ và hành trình phát triển",
            icon: "about",
          },
          {
            label: "Blog & Kiến thức",
            href: "/blog",
            description: "Cập nhật xu hướng chuyển đổi số & AI",
            icon: "blog",
          },
          {
            label: "Tài liệu kỹ thuật",
            href: "/tai-lieu",
            description: "Hướng dẫn tích hợp và vận hành hệ thống",
            icon: "docs",
          },
          {
            label: "Liên hệ hỗ trợ",
            href: "/lien-he",
            description: "Kết nối trực tiếp đội ngũ tư vấn 24/7",
            icon: "contact",
          },
        ],
      },
    ],
  },
];

const ICON_COLOR_MAP: Record<NavIconKey, string> = {
  enterprise:
    "bg-indigo-50 text-indigo-600 group-hover/item:bg-indigo-600 group-hover/item:text-white dark:bg-indigo-950/70 dark:text-indigo-400",
  sme: "bg-sky-50 text-sky-600 group-hover/item:bg-sky-600 group-hover/item:text-white dark:bg-sky-950/70 dark:text-sky-400",
  startup:
    "bg-emerald-50 text-emerald-600 group-hover/item:bg-emerald-600 group-hover/item:text-white dark:bg-emerald-950/70 dark:text-emerald-400",
  ai: "bg-violet-50 text-violet-600 group-hover/item:bg-violet-600 group-hover/item:text-white dark:bg-violet-950/70 dark:text-violet-400",
  omnichannel:
    "bg-cyan-50 text-cyan-600 group-hover/item:bg-cyan-600 group-hover/item:text-white dark:bg-cyan-950/70 dark:text-cyan-400",
  security:
    "bg-amber-50 text-amber-600 group-hover/item:bg-amber-600 group-hover/item:text-white dark:bg-amber-950/70 dark:text-amber-400",
  platform:
    "bg-indigo-50 text-indigo-600 group-hover/item:bg-indigo-600 group-hover/item:text-white dark:bg-indigo-950/70 dark:text-indigo-400",
  analytics:
    "bg-cyan-50 text-cyan-600 group-hover/item:bg-cyan-600 group-hover/item:text-white dark:bg-cyan-950/70 dark:text-cyan-400",
  api: "bg-emerald-50 text-emerald-600 group-hover/item:bg-emerald-600 group-hover/item:text-white dark:bg-emerald-950/70 dark:text-emerald-400",
  connect:
    "bg-violet-50 text-violet-600 group-hover/item:bg-violet-600 group-hover/item:text-white dark:bg-violet-950/70 dark:text-violet-400",
  about:
    "bg-zinc-100 text-zinc-700 group-hover/item:bg-zinc-900 group-hover/item:text-white dark:bg-zinc-800 dark:text-zinc-300",
  blog: "bg-sky-50 text-sky-600 group-hover/item:bg-sky-600 group-hover/item:text-white dark:bg-sky-950/70 dark:text-sky-400",
  docs: "bg-indigo-50 text-indigo-600 group-hover/item:bg-indigo-600 group-hover/item:text-white dark:bg-indigo-950/70 dark:text-indigo-400",
  contact:
    "bg-emerald-50 text-emerald-600 group-hover/item:bg-emerald-600 group-hover/item:text-white dark:bg-emerald-950/70 dark:text-emerald-400",
};

function NavIcon({ icon }: { icon: NavIconKey }) {
  const cls = "h-5 w-5 shrink-0";

  switch (icon) {
    case "enterprise":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 21h18" />
          <path d="M5 21V7l8-4v18" />
          <path d="M19 21V11l-6-4" />
          <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
        </svg>
      );
    case "sme":
    case "platform":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2 2 7l10 5 10-5-10-5Z" />
          <path d="m2 17 10 5 10-5" />
          <path d="m2 12 10 5 10-5" />
        </svg>
      );
    case "startup":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
        </svg>
      );
    case "ai":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      );
    case "omnichannel":
    case "connect":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4" />
          <path d="m15.4 6.5-6.8 4" />
        </svg>
      );
    case "security":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "analytics":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case "api":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m16 18 6-6-6-6" />
          <path d="m8 6-6 6 6 6" />
        </svg>
      );
    case "about":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      );
    case "blog":
    case "docs":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case "contact":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
  }
}

function ChevronDownIcon({ rotated }: { rotated: boolean }) {
  return (
    <svg
      className={`h-3.5 w-3.5 transition-transform duration-200 ${rotated ? "rotate-180" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SubMenuItemLink({
  sub,
  pathname,
  onSelect,
}: {
  sub: NavSubItem;
  pathname: string;
  onSelect: () => void;
}) {
  const active = isRouteActive(pathname, sub.href);

  return (
    <Link
      href={sub.href}
      role="menuitem"
      onClick={onSelect}
      className={`group/item flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
        active
          ? "bg-indigo-50/90 dark:bg-indigo-950/50"
          : "hover:bg-zinc-50 dark:hover:bg-zinc-800/70"
      }`}
    >
      <span
        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${ICON_COLOR_MAP[sub.icon]}`}
      >
        <NavIcon icon={sub.icon} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="text-sm font-semibold text-zinc-900 group-hover/item:text-indigo-600 dark:text-zinc-100 dark:group-hover/item:text-indigo-400">
            {sub.label}
          </span>
          {sub.badge && (
            <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-indigo-700 dark:bg-indigo-900/70 dark:text-indigo-300">
              {sub.badge}
            </span>
          )}
        </span>
        <span className="mt-0.5 block text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          {sub.description}
        </span>
      </span>
    </Link>
  );
}

function DesktopMegaMenu({
  item,
  pathname,
  onSelect,
}: {
  item: NavItem;
  pathname: string;
  onSelect: () => void;
}) {
  const groups = item.groups ?? [];
  const hasFeatured = Boolean(item.featured);
  const isMultiColumn = groups.length > 1 || hasFeatured;

  const panelWidthClass = hasFeatured
    ? "w-[860px]"
    : groups.length > 1
      ? "w-[640px]"
      : "w-[360px]";

  const alignClass = item.label === "Thêm" ? "right-0" : "left-0";

  return (
    <div className={`absolute top-full z-50 pt-3 ${alignClass}`}>
      <div
        role="menu"
        aria-label={item.label}
        className={`${panelWidthClass} max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xl shadow-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/50`}
      >
        <div
          className={`grid gap-6 p-5 ${
            hasFeatured
              ? "grid-cols-[1fr_1fr_270px]"
              : isMultiColumn
                ? "grid-cols-2"
                : "grid-cols-1"
          }`}
        >
          {groups.map((group) => (
            <div key={group.title} className="space-y-2.5">
              <p className="px-2.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map((sub) => (
                  <SubMenuItemLink
                    key={sub.href}
                    sub={sub}
                    pathname={pathname}
                    onSelect={onSelect}
                  />
                ))}
              </div>
            </div>
          ))}

          {item.featured && (
            <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-600 p-5 text-white shadow-inner">
              <div>
                <span className="inline-flex rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-indigo-50 backdrop-blur-sm">
                  {item.featured.eyebrow}
                </span>
                <h3 className="mt-3 text-base font-bold leading-snug">
                  {item.featured.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-indigo-100/90">
                  {item.featured.description}
                </p>
                <ul className="mt-3.5 space-y-2">
                  {item.featured.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-indigo-50"
                    >
                      <svg
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={item.featured.ctaHref}
                onClick={onSelect}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-indigo-700 shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-indigo-50"
              >
                <span>{item.featured.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50/80 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-950/60">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Cần chuyên viên demo hệ thống 1-1 miễn phí?
          </span>
          <Link
            href={item.href}
            onClick={onSelect}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            Xem tổng quan {item.label.toLowerCase()} →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("Giải pháp");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);

    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full border-b transition-shadow duration-200 ${
        scrolled
          ? "border-zinc-200/90 bg-white/95 shadow-md shadow-zinc-950/5 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95"
          : "border-zinc-200/70 bg-white dark:border-zinc-800/80 dark:bg-zinc-950"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Main Navigation */}
        <div className="flex items-center gap-7">
          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="Futurix — Trang chủ"
            className="shrink-0 transition-opacity hover:opacity-90"
          >
            <Logo size="md" />
          </Link>

          <nav aria-label="Menu chính" className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const hasChildren = Boolean(item.groups?.length);
              const isOpen = openDropdown === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeAllMenus}
                    className={`rounded-full px-3.5 py-2 text-[15px] font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                        : "text-zinc-700 hover:bg-zinc-100/80 hover:text-indigo-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-indigo-400"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium whitespace-nowrap transition-colors ${
                      active || isOpen
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                        : "text-zinc-700 hover:bg-zinc-100/80 hover:text-indigo-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-indigo-400"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon rotated={isOpen} />
                  </button>

                  {isOpen && (
                    <DesktopMegaMenu
                      item={item}
                      pathname={pathname}
                      onSelect={closeAllMenus}
                    />
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Right: Sapo-style Dual CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/dang-nhap"
            onClick={closeAllMenus}
            className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-indigo-600 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:hover:text-indigo-400"
          >
            Đăng nhập
          </Link>
          <Link
            href="/dung-thu"
            onClick={closeAllMenus}
            className="rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-600/30"
          >
            Dùng thử miễn phí
          </Link>
        </div>

        {/* Mobile / Tablet Toggle */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 hover:bg-zinc-100 lg:hidden dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          {mobileMenuOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-zinc-200 bg-white px-4 pb-6 pt-3 lg:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <nav aria-label="Menu di động" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const hasChildren = Boolean(item.groups?.length);
              const expanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeAllMenus}
                    className={`block rounded-xl px-3.5 py-2.5 text-[15px] font-medium ${
                      active
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                        : "text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="space-y-1">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium ${
                      active || expanded
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                        : "text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon rotated={expanded} />
                  </button>

                  {expanded && item.groups && (
                    <div className="ml-2 space-y-4 border-l-2 border-indigo-100 pl-3 pt-1 pb-2 dark:border-indigo-900/60">
                      {item.groups.map((group) => (
                        <div key={group.title} className="space-y-1">
                          <p className="px-2.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                            {group.title}
                          </p>
                          {group.items.map((sub) => (
                            <SubMenuItemLink
                              key={sub.href}
                              sub={sub}
                              pathname={pathname}
                              onSelect={closeAllMenus}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <Link
              href="/dang-nhap"
              onClick={closeAllMenus}
              className="rounded-full border border-zinc-300 px-4 py-2.5 text-center text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              Đăng nhập
            </Link>
            <Link
              href="/dung-thu"
              onClick={closeAllMenus}
              className="rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm"
            >
              Dùng thử miễn phí
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

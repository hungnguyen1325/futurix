"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem, SolutionIconKey } from "@/types/navigation";

const NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", href: "/" },
  {
    label: "Giải pháp",
    href: "/giai-phap",
    children: [
      {
        label: "Enterprise",
        href: "/giai-phap/enterprise",
        description:
          "Nền tảng toàn diện, bảo mật cao và tùy biến theo quy mô tập đoàn.",
        badge: "Nổi bật",
        icon: "enterprise",
      },
      {
        label: "Doanh nghiệp SME",
        href: "/giai-phap/sme",
        description:
          "Triển khai nhanh, tối ưu chi phí vận hành và tăng trưởng doanh thu.",
        icon: "sme",
      },
      {
        label: "AI & Tự động hóa",
        href: "/giai-phap/ai-automation",
        description:
          "Tự động hóa quy trình nghiệp vụ với trợ lý AI thông minh.",
        icon: "ai",
      },
      {
        label: "Cloud & Bảo mật",
        href: "/giai-phap/cloud-security",
        description:
          "Hạ tầng đám mây linh hoạt, phân quyền chặt chẽ và sẵn sàng mở rộng.",
        icon: "security",
      },
    ],
  },
  { label: "Sản phẩm", href: "/san-pham" },
  { label: "Bảng giá", href: "/bang-gia" },
  { label: "Liên hệ", href: "/lien-he" },
];

function SolutionIcon({ icon }: { icon: SolutionIconKey }) {
  const baseClass = "h-5 w-5 shrink-0";

  switch (icon) {
    case "enterprise":
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 21h18" />
          <path d="M5 21V7l8-4v18" />
          <path d="M19 21V11l-6-4" />
          <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
        </svg>
      );
    case "sme":
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2 2 7l10 5 10-5-10-5Z" />
          <path d="m2 17 10 5 10-5" />
          <path d="m2 12 10 5 10-5" />
        </svg>
      );
    case "ai":
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      );
    case "security":
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
}

function ChevronDownIcon({ rotated }: { rotated: boolean }) {
  return (
    <svg
      className={`h-4 w-4 transition-transform duration-200 ${rotated ? "rotate-180" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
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

export default function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("Giải pháp");
  const headerRef = useRef<HTMLElement>(null);

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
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

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/85"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={closeAllMenus}
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-extrabold text-white shadow-sm">
            F
          </span>
          <span>Futurix</span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Menu chính" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeAllMenus}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-zinc-100 text-indigo-600 dark:bg-zinc-900 dark:text-indigo-400"
                      : "text-zinc-700 hover:bg-zinc-100/80 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900/80 dark:hover:text-zinc-50"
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
                    setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active || isOpen
                      ? "bg-zinc-100 text-indigo-600 dark:bg-zinc-900 dark:text-indigo-400"
                      : "text-zinc-700 hover:bg-zinc-100/80 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900/80 dark:hover:text-zinc-50"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDownIcon rotated={isOpen} />
                </button>

                {isOpen && item.children && (
                  <div className="absolute left-0 top-full pt-2">
                    <div
                      role="menu"
                      aria-label={item.label}
                      className="w-[460px] rounded-2xl border border-zinc-200 bg-white p-3 shadow-xl shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40"
                    >
                      <div className="grid gap-1">
                        {item.children.map((sub) => {
                          const subActive = isRouteActive(pathname, sub.href);
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              onClick={closeAllMenus}
                              className={`group flex items-start gap-3.5 rounded-xl p-3 transition-colors ${
                                subActive
                                  ? "bg-indigo-50/90 dark:bg-indigo-950/50"
                                  : "hover:bg-zinc-50 dark:hover:bg-zinc-800/70"
                              }`}
                            >
                              <div
                                className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                  subActive
                                    ? "border-indigo-200 bg-indigo-600 text-white dark:border-indigo-700"
                                    : "border-zinc-200 bg-zinc-50 text-zinc-700 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:border-indigo-800 dark:group-hover:bg-indigo-950 dark:group-hover:text-indigo-400"
                                }`}
                              >
                                <SolutionIcon icon={sub.icon} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-zinc-950 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400">
                                    {sub.label}
                                  </span>
                                  {sub.badge && (
                                    <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-900/70 dark:text-indigo-300">
                                      {sub.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                  {sub.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="mt-2 flex items-center justify-between border-t border-zinc-100 px-3 pt-2.5 dark:border-zinc-800">
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          Cần kiến trúc riêng cho doanh nghiệp?
                        </span>
                        <Link
                          href={item.href}
                          onClick={closeAllMenus}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                        >
                          Xem tất cả giải pháp →
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/dang-nhap"
            onClick={closeAllMenus}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
          >
            Đăng nhập
          </Link>
          <Link
            href="/giai-phap/enterprise"
            onClick={closeAllMenus}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500"
          >
            Tư vấn Enterprise
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 hover:bg-zinc-100 md:hidden dark:text-zinc-300 dark:hover:bg-zinc-900"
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

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 pb-5 pt-3 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <nav aria-label="Menu di động" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeAllMenus}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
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
                      setMobileExpanded((prev) => (prev === item.label ? null : item.label))
                    }
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon rotated={expanded} />
                  </button>

                  {expanded && item.children && (
                    <div className="ml-3 space-y-1 border-l border-zinc-200 pl-3 dark:border-zinc-800">
                      {item.children.map((sub) => {
                        const subActive = isRouteActive(pathname, sub.href);
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeAllMenus}
                            className={`flex items-start gap-3 rounded-lg px-3 py-2 ${
                              subActive
                                ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
                                : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                            }`}
                          >
                            <span className="mt-0.5 text-indigo-600 dark:text-indigo-400">
                              <SolutionIcon icon={sub.icon} />
                            </span>
                            <div>
                              <div className="flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                <span>{sub.label}</span>
                                {sub.badge && (
                                  <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-900/70 dark:text-indigo-300">
                                    {sub.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                {sub.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <Link
              href="/dang-nhap"
              onClick={closeAllMenus}
              className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-center text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              Đăng nhập
            </Link>
            <Link
              href="/giai-phap/enterprise"
              onClick={closeAllMenus}
              className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Tư vấn Enterprise
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

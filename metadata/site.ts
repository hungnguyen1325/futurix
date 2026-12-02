export const SITE_CONFIG = {
  name: "Futurix",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://futurix.vn",
  defaultTitle: "Futurix — Giải pháp công nghệ toàn diện cho doanh nghiệp",
  titleTemplate: "%s | Futurix",
  description:
    "Nền tảng công nghệ Futurix giúp tối ưu vận hành, tự động hóa quy trình bằng AI và mở rộng hạ tầng linh hoạt cho doanh nghiệp SME đến Enterprise.",
  locale: "vi_VN",
  keywords: [
    "Futurix",
    "giải pháp doanh nghiệp",
    "Enterprise",
    "SME",
    "AI tự động hóa",
    "Cloud bảo mật",
    "chuyển đổi số",
  ],
} as const;

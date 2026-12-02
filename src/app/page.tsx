import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1 bg-white dark:bg-zinc-950">
      <section className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-24 sm:px-6 lg:px-8">
        <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950/60 dark:text-indigo-300">
          Nền tảng công nghệ Futurix
        </span>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
          Giải pháp số toàn diện cho doanh nghiệp hiện đại
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          Tối ưu vận hành, tự động hóa quy trình bằng AI và mở rộng hạ tầng
          linh hoạt từ doanh nghiệp vừa và nhỏ đến tập đoàn quy mô lớn.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/giai-phap/enterprise"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500"
          >
            Khám phá Enterprise
          </Link>
          <Link
            href="/giai-phap"
            className="rounded-lg border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            Xem tất cả giải pháp
          </Link>
        </div>
      </section>
    </main>
  );
}

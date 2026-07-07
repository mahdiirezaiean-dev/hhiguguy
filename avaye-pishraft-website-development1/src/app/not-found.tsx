import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <span className="num text-7xl md:text-9xl font-black text-gradient-gold">۴۰۴</span>
      <p className="mt-4 text-lg text-fg-soft">این صفحه یافت نشد — This page was not found.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-green to-firouzeh px-7 py-3.5 text-white font-bold shadow-lg"
      >
        بازگشت به خانه / Back home
      </Link>
    </div>
  );
}

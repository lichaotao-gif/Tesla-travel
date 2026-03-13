import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#171a21]/95 backdrop-blur">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold text-white"
        >
          <span className="text-[#cc0000]">T</span>
          <span>Tesla TripBook</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-zinc-300">
          <Link href="/" className="transition-colors hover:text-white">
            首页
          </Link>
          <Link href="/my-trips" className="transition-colors hover:text-white">
            我的行程
          </Link>
          <Link href="/square" className="transition-colors hover:text-white">
            攻略广场
          </Link>
        </nav>
      </div>
    </header>
  );
}

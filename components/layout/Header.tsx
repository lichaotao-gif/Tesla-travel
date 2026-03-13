"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { HeaderAuth } from "@/components/layout/HeaderAuth";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-zinc-50/95 backdrop-blur dark:border-white/10 dark:bg-[#171a21]/95">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white"
        >
          <span className="text-[#cc0000]">T</span>
          <span>Tesla TripBook</span>
        </Link>
        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-200/80 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            首页
          </Link>
          <Link
            href="/my-trips"
            className="rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-200/80 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            我的行程
          </Link>
          <Link
            href="/square"
            className="rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-200/80 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            攻略广场
          </Link>
          <HeaderAuth />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

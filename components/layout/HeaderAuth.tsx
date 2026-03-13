"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

export function HeaderAuth() {
  const { user, logout, isLoading } = useAuth();

  if (isLoading) {
    return (
      <span className="text-sm text-zinc-400">...</span>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <span className="max-w-[120px] truncate text-sm text-zinc-600 dark:text-zinc-300">
          {user.nickname || user.phone}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-white"
          onClick={logout}
        >
          退出
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <Link href="/login">
        <Button variant="ghost" size="sm" className="text-zinc-600 dark:text-zinc-300">
          登录
        </Button>
      </Link>
      <Link href="/register">
        <Button size="sm">注册</Button>
      </Link>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get("returnUrl") || "/";
  const { sendPhoneCode, register, registerWithEmail } = useAuth();

  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [emailPassword, setEmailPassword] = useState("");
  const [codeCountdown, setCodeCountdown] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const sendCode = async () => {
    setError("");
    try {
      await sendPhoneCode(phone);
      setCodeCountdown(60);
      const timer = setInterval(() => {
        setCodeCountdown((c) => {
          if (c <= 1) {
            clearInterval(timer);
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "发送验证码失败");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(phone, code, password);
      router.push(returnUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "注册失败");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await registerWithEmail(email, emailPassword);
      router.push(returnUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "注册失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
            注册
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            注册后即可生成攻略、管理行程
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="reg-phone" className="text-zinc-600 dark:text-zinc-300">
                手机号
              </Label>
              <Input
                id="reg-phone"
                type="tel"
                placeholder="请输入手机号"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={11}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-code" className="text-zinc-600 dark:text-zinc-300">
                验证码
              </Label>
              <div className="flex gap-2">
                <Input
                  id="reg-code"
                  type="text"
                  placeholder="请输入验证码"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  maxLength={6}
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={sendCode}
                  disabled={codeCountdown > 0}
                  className="shrink-0"
                >
                  {codeCountdown > 0 ? `${codeCountdown}s 后重发` : "获取验证码"}
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-password" className="text-zinc-600 dark:text-zinc-300">
                设置密码（至少 6 位）
              </Label>
              <Input
                id="reg-password"
                type="password"
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "注册中…" : "注册"}
            </Button>
          </form>
          <div className="my-4 flex items-center gap-2">
            <span className="flex-1 border-t border-zinc-200 dark:border-white/10" />
            <span className="text-xs text-zinc-500">或</span>
            <span className="flex-1 border-t border-zinc-200 dark:border-white/10" />
          </div>
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reg-email" className="text-zinc-600 dark:text-zinc-300">
                邮箱
              </Label>
              <Input
                id="reg-email"
                type="email"
                placeholder="请输入邮箱"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-email-password" className="text-zinc-600 dark:text-zinc-300">
                设置密码（至少 6 位）
              </Label>
              <Input
                id="reg-email-password"
                type="password"
                placeholder="请输入密码"
                value={emailPassword}
                onChange={(e) => setEmailPassword(e.target.value)}
                minLength={6}
              />
            </div>
            <Button type="submit" variant="outline" className="w-full" disabled={loading}>
              {loading ? "注册中…" : "使用邮箱注册"}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
            已有账号？{" "}
            <Link
              href={`/login?returnUrl=${encodeURIComponent(returnUrl)}`}
              className="font-medium text-[#cc0000] hover:underline"
            >
              去登录
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

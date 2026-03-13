"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";

type Tab = "sms" | "password";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get("returnUrl") || "/";
  const { sendPhoneCode, loginWithSms, loginWithPassword, loginWithWechat } = useAuth();

  const [tab, setTab] = useState<Tab>("sms");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [codeCountdown, setCodeCountdown] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [wechatLoading, setWechatLoading] = useState(false);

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

  const handleSmsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginWithSms(phone, code);
      router.push(returnUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "登录失败");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginWithPassword(account, password);
      router.push(returnUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "登录失败");
    } finally {
      setLoading(false);
    }
  };

  const handleWechatLogin = async () => {
    setError("");
    setWechatLoading(true);
    try {
      await loginWithWechat();
      router.push(returnUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "微信登录失败");
    } finally {
      setWechatLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
            登录
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            登录后即可生成攻略、管理行程
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Tabs */}
          <div className="flex rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-white/10 dark:bg-white/5">
            <button
              type="button"
              onClick={() => setTab("sms")}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                tab === "sms"
                  ? "bg-white text-zinc-900 shadow dark:bg-white/10 dark:text-white"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              短信验证码登录
            </button>
            <button
              type="button"
              onClick={() => setTab("password")}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                tab === "password"
                  ? "bg-white text-zinc-900 shadow dark:bg-white/10 dark:text-white"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              密码登录
            </button>
          </div>

          {error && (
            <div className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          {tab === "sms" && (
            <form onSubmit={handleSmsLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-phone" className="text-zinc-600 dark:text-zinc-300">
                  手机号
                </Label>
                <Input
                  id="login-phone"
                  type="tel"
                  placeholder="请输入手机号"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  maxLength={11}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-code" className="text-zinc-600 dark:text-zinc-300">
                  验证码
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="login-code"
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
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "登录中…" : "登录"}
              </Button>
            </form>
          )}

          {tab === "password" && (
            <form onSubmit={handlePasswordLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-account" className="text-zinc-600 dark:text-zinc-300">
                  邮箱
                </Label>
                <Input
                  id="login-account"
                  type="email"
                  placeholder="请输入邮箱（Supabase 密码登录使用邮箱）"
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-zinc-600 dark:text-zinc-300">
                  密码
                </Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="请输入密码"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "登录中…" : "登录"}
              </Button>
            </form>
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-200 dark:border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs text-zinc-500 dark:text-zinc-400">
              其他方式
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full border-zinc-300 dark:border-white/20"
            onClick={handleWechatLogin}
            disabled={wechatLoading}
          >
            <WechatIcon className="mr-2 h-5 w-5" />
            {wechatLoading ? "登录中…" : "微信登录"}
          </Button>

          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            还没有账号？{" "}
            <Link
              href={`/register?returnUrl=${encodeURIComponent(returnUrl)}`}
              className="font-medium text-[#cc0000] hover:underline"
            >
              立即注册
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function WechatIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578-.857-5.152 0-7.73-.272-.022-.535-.05-.81-.05-.276 0-.543.028-.812.05C10.228 3.666 9.505 2.188 8.69 2.188zm5.617 0c-.813 0-1.537 1.478-2.514 4.242.269.022.537.05.812.05.277 0 .544-.028.811-.05.857 2.578.857 5.152 0 7.73.272.022.535.05.81.05 4.8 0 8.691-3.288 8.691-7.342 0-4.054-3.891-7.342-8.69-7.342h-.109zm-4.54 3.295c.542 0 .982.44.982.982a.98.98 0 0 1-.982.983.98.98 0 0 1-.982-.983c0-.542.44-.982.982-.982zm4.54 0c.542 0 .982.44.982.982a.98.98 0 0 1-.982.983.98.98 0 0 1-.982-.983c0-.542.44-.982.982-.982z" />
    </svg>
  );
}

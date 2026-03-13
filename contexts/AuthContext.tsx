"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { User } from "@/lib/auth";
import { getStoredUser, setStoredUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/client";

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  sendPhoneCode: (phone: string) => Promise<void>;
  loginWithSms: (phone: string, code: string) => Promise<void>;
  loginWithPassword: (account: string, password: string) => Promise<void>;
  loginWithWechat: () => Promise<void>;
  register: (phone: string, code: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function mapAuthUser(supabaseUser: { id: string; phone?: string; email?: string } | null, profile: { phone?: string; nickname?: string } | null): User | null {
  if (!supabaseUser) return null;
  const phone = profile?.phone || supabaseUser.phone || supabaseUser.email || "";
  const nickname = profile?.nickname || (phone ? `用户${phone.slice(-4)}` : "用户");
  return {
    id: supabaseUser.id,
    phone,
    nickname,
  };
}

function mockUser(phone: string, nickname?: string): User {
  return {
    id: "u-" + Date.now(),
    phone,
    nickname: nickname || `用户${phone.slice(-4)}`,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const supabase = (() => {
    try {
      return createClient();
    } catch {
      return null;
    }
  })();

  const fetchUser = useCallback(async () => {
    if (!supabase) {
      setUser(getStoredUser());
      setIsLoading(false);
      return;
    }
    const { data: { user: authUser } } = await supabase.auth.getUser();
    if (!authUser) {
      setUser(null);
      setIsLoading(false);
      return;
    }
    const { data: profile } = await supabase
      .from("profiles")
      .select("phone, nickname")
      .eq("id", authUser.id)
      .single();
    setUser(mapAuthUser(authUser, profile));
    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    if (!supabase) {
      setUser(getStoredUser());
      setIsLoading(false);
      return;
    }
    fetchUser();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      fetchUser();
    });
    return () => subscription.unsubscribe();
  }, [supabase, fetchUser]);

  const sendPhoneCode = useCallback(
    async (phone: string) => {
      if (!/^1\d{10}$/.test(phone)) throw new Error("请输入正确的手机号");
      if (!supabase) {
        return;
      }
      const { error } = await supabase.auth.signInWithOtp({
        phone: "+86" + phone,
      });
      if (error) throw new Error(error.message || "发送验证码失败");
    },
    [supabase]
  );

  const loginWithSms = useCallback(
    async (phone: string, code: string) => {
      if (!/^1\d{10}$/.test(phone)) throw new Error("请输入正确的手机号");
      if (!/^\d{4,6}$/.test(code)) throw new Error("请输入验证码");
      if (!supabase) {
        const u = mockUser(phone);
        setUser(u);
        setStoredUser(u);
        return;
      }
      const { data, error } = await supabase.auth.verifyOtp({
        phone: "+86" + phone,
        token: code,
        type: "sms",
      });
      if (error) throw new Error(error.message || "验证码错误");
      if (!data.user) throw new Error("登录失败");
      await fetchUser();
    },
    [supabase, fetchUser]
  );

  const loginWithPassword = useCallback(
    async (account: string, password: string) => {
      if (!account.trim() || !password) throw new Error("请输入账号和密码");
      if (!supabase) {
        const u = mockUser(account.includes("@") ? "13800138000" : account, account);
        setUser(u);
        setStoredUser(u);
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({
        email: account.trim(),
        password,
      });
      if (error) throw new Error(error.message === "Invalid login credentials" ? "邮箱或密码错误" : error.message);
      await fetchUser();
    },
    [supabase, fetchUser]
  );

  const loginWithWechat = useCallback(async () => {
    if (!supabase) {
      const u = mockUser("13800138000", "微信用户");
      setUser(u);
      setStoredUser(u);
      return;
    }
    // 微信需在 Supabase 配置自定义 OAuth，类型上不在内置 Provider 里
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "wechat" as "google",
    });
    if (error) throw new Error(error.message || "微信登录暂未配置，请使用邮箱或手机号登录");
  }, [supabase]);

  const register = useCallback(
    async (phone: string, code: string, password: string) => {
      if (!/^1\d{10}$/.test(phone)) throw new Error("请输入正确的手机号");
      if (!/^\d{4,6}$/.test(code)) throw new Error("请输入验证码");
      if (password.length < 6) throw new Error("密码至少 6 位");
      if (!supabase) {
        const u = mockUser(phone, `用户${phone.slice(-4)}`);
        setUser(u);
        setStoredUser(u);
        return;
      }
      const { error: verifyError } = await supabase.auth.verifyOtp({
        phone: "+86" + phone,
        token: code,
        type: "sms",
      });
      if (verifyError) throw new Error(verifyError.message || "验证码错误");
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw new Error(updateError.message || "设置密码失败");
      await fetchUser();
    },
    [supabase, fetchUser]
  );

  const registerWithEmail = useCallback(
    async (email: string, password: string) => {
      if (!email.trim() || !password) throw new Error("请输入邮箱和密码");
      if (password.length < 6) throw new Error("密码至少 6 位");
      if (!supabase) {
        const u = mockUser(email, email.split("@")[0]);
        setUser(u);
        setStoredUser(u);
        return;
      }
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      if (error) throw new Error(error.message === "User already registered" ? "该邮箱已注册，请直接登录" : error.message);
      await fetchUser();
    },
    [supabase, fetchUser]
  );

  const logout = useCallback(async () => {
    if (supabase) await supabase.auth.signOut();
    setStoredUser(null);
    setUser(null);
  }, [supabase]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        sendPhoneCode,
        loginWithSms,
        loginWithPassword,
        loginWithWechat,
        register,
        registerWithEmail,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

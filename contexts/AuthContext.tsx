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

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  loginWithSms: (phone: string, code: string) => Promise<void>;
  loginWithPassword: (account: string, password: string) => Promise<void>;
  loginWithWechat: () => Promise<void>;
  register: (phone: string, code: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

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

  useEffect(() => {
    setUser(getStoredUser());
    setIsLoading(false);
  }, []);

  const loginWithSms = useCallback(async (phone: string, code: string) => {
    if (!/^1\d{10}$/.test(phone)) throw new Error("请输入正确的手机号");
    if (!/^\d{4,6}$/.test(code)) throw new Error("请输入验证码");
    await new Promise((r) => setTimeout(r, 500));
    const u = mockUser(phone);
    setUser(u);
    setStoredUser(u);
  }, []);

  const loginWithPassword = useCallback(
    async (account: string, password: string) => {
      if (!account.trim() || !password) throw new Error("请输入账号和密码");
      await new Promise((r) => setTimeout(r, 500));
      const u = mockUser(account.includes("@") ? "13800138000" : account, account);
      setUser(u);
      setStoredUser(u);
    },
    []
  );

  const loginWithWechat = useCallback(async () => {
    await new Promise((r) => setTimeout(r, 800));
    const u = mockUser("13800138000", "微信用户");
    setUser(u);
    setStoredUser(u);
  }, []);

  const register = useCallback(
    async (phone: string, code: string, password: string) => {
      if (!/^1\d{10}$/.test(phone)) throw new Error("请输入正确的手机号");
      if (!/^\d{4,6}$/.test(code)) throw new Error("请输入验证码");
      if (password.length < 6) throw new Error("密码至少 6 位");
      await new Promise((r) => setTimeout(r, 500));
      const u = mockUser(phone, `用户${phone.slice(-4)}`);
      setUser(u);
      setStoredUser(u);
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    setStoredUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginWithSms,
        loginWithPassword,
        loginWithWechat,
        register,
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

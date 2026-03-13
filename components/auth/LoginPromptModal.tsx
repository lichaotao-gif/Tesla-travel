"use client";

import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface LoginPromptModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginPromptModal({ open, onOpenChange }: LoginPromptModalProps) {
  const router = useRouter();

  const goLogin = () => {
    onOpenChange(false);
    router.push("/login?returnUrl=/");
  };

  const goRegister = () => {
    onOpenChange(false);
    router.push("/register?returnUrl=/");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-zinc-900 dark:text-white">
            请先登录或注册
          </DialogTitle>
          <DialogDescription className="text-zinc-500 dark:text-zinc-400">
            登录后即可生成专属特斯拉自驾攻略，并保存到「我的行程」。
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button variant="outline" onClick={goRegister}>
            去注册
          </Button>
          <Button onClick={goLogin}>
            去登录
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, Lock } from "@/components/icons";

interface PublishToggleProps {
  visibility: "private" | "public";
  onToggle: (v: "private" | "public") => void;
}

export function PublishToggle({ visibility, onToggle }: PublishToggleProps) {
  return (
    <Card className="border-white/10 bg-white/5">
      <CardHeader>
        <h3 className="text-lg font-semibold text-white">发布设置</h3>
        <p className="text-sm text-zinc-400">
          选择是否将本行程攻略公开到攻略广场，供其他车主参考
        </p>
      </CardHeader>
      <CardContent className="flex gap-4">
        <Button
          variant={visibility === "public" ? "default" : "outline"}
          className="flex-1"
          onClick={() => onToggle("public")}
        >
          <Globe className="mr-2 h-4 w-4" />
          公开发布到平台
        </Button>
        <Button
          variant={visibility === "private" ? "default" : "outline"}
          className="flex-1"
          onClick={() => onToggle("private")}
        >
          <Lock className="mr-2 h-4 w-4" />
          仅自己可见
        </Button>
      </CardContent>
    </Card>
  );
}

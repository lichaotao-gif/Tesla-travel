"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mountain, Utensils } from "@/components/icons";
import type { TripSpot } from "@/lib/types";

interface ArrivalChecklistProps {
  spots: TripSpot[];
  onArrive: (spotId: string, arrived: boolean) => void;
  onCostChange: (spotId: string, cost: number | undefined) => void;
}

export function ArrivalChecklist({
  spots,
  onArrive,
  onCostChange,
}: ArrivalChecklistProps) {
  const sorted = [...spots].sort((a, b) => a.order - b.order);
  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">已到达确认 & 真实花销</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">到达后勾选并填写实际花费</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {sorted.map((s) => (
          <div
            key={s.id}
            className={`rounded-xl border p-4 transition-colors ${
              s.arrivedAt
                ? "border-[#cc0000]/30 bg-[#cc0000]/5"
                : "border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-white/5"
            }`}
          >
            <div className="flex items-start gap-3">
              <Checkbox
                checked={!!s.arrivedAt}
                onChange={(e) => onArrive(s.id, e.target.checked)}
                className="mt-0.5"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {s.type === "scenic" ? (
                    <Mountain className="h-4 w-4 text-[#cc0000]" />
                  ) : (
                    <Utensils className="h-4 w-4 text-[#cc0000]" />
                  )}
                  <span className="font-medium text-zinc-900 dark:text-white">{s.name}</span>
                </div>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.description}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Label htmlFor={`cost-${s.id}`} className="text-xs text-zinc-500">
                    实际花销（元）
                  </Label>
                  <Input
                    id={`cost-${s.id}`}
                    type="number"
                    min={0}
                    step={1}
                    placeholder="选填"
                    value={s.actualCost != null ? s.actualCost : ""}
                    onChange={(e) => {
                      const v = e.target.value;
                      onCostChange(s.id, v === "" ? undefined : Number(v));
                    }}
                    className="h-8 w-24 dark:bg-white/5"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

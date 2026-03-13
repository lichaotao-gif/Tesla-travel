"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { TripRequest } from "@/lib/types";
import { useLocalTrips } from "@/hooks/useLocalTrips";
import { useAuth } from "@/contexts/AuthContext";
import { LoginPromptModal } from "@/components/auth/LoginPromptModal";
import { getPendingTripForm, setPendingTripForm, clearPendingTripForm } from "@/lib/auth";

const PREFERENCE_OPTIONS = [
  "自然风光",
  "美食",
  "亲子",
  "海滨",
  "城市漫步",
  "古镇",
  "户外",
];

const MOCK_EQUIPMENT = [
  "特斯拉随车充 / 充电转接头",
  "手机支架与车载充电线",
  "遮阳帘 / 天窗遮阳",
  "应急补胎 kit",
  "饮用水与轻便零食",
  "驾驶证、行驶证、身份证",
];

function generateMockTrip(request: TripRequest) {
  const id = "t-" + Date.now();
  const totalKm = 150 + Math.floor(Math.random() * 400);
  const electricityCost = Math.round((totalKm / 100) * 25);
  const foodCost = request.days * (200 + Math.floor(Math.random() * 150));
  const spotCount = 2 + request.days;
  const spots = Array.from({ length: spotCount }, (_, i) => ({
    id: `${id}-s${i}`,
    type: i % 2 === 0 ? ("scenic" as const) : ("food" as const),
    name: i % 2 === 0 ? `景点 ${i + 1}` : `美食推荐 ${i + 1}`,
    description: "推荐前往，适合特斯拉车主途中休整。",
    location: request.destination + "附近",
    order: i + 1,
    estimatedCost: i % 2 === 0 ? 0 : 80 + Math.floor(Math.random() * 120),
  }));
  return {
    id,
    createdAt: new Date().toISOString(),
    request,
    status: "draft" as const,
    visibility: "private" as const,
    equipment: MOCK_EQUIPMENT,
    totalDistanceKm: totalKm,
    estimatedElectricityCost: electricityCost,
    estimatedFoodCost: foodCost,
    destinationGuide: `${request.destination} 适合 ${request.days} 日游，建议提前在特斯拉 App 内规划超充站点，享受沿途风景与美食。`,
    spots,
  };
}

export function SearchForm() {
  const router = useRouter();
  const { user } = useAuth();
  const { addTrip } = useLocalTrips();
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("2");
  const [preferences, setPreferences] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [loginPromptOpen, setLoginPromptOpen] = useState(false);

  useEffect(() => {
    const pending = getPendingTripForm();
    if (pending && user) {
      setDeparture(pending.departure);
      setDestination(pending.destination);
      setDays(pending.days);
      setPreferences(pending.preferences);
      clearPendingTripForm();
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!departure.trim() || !destination.trim()) return;
    if (!user) {
      setPendingTripForm({
        departure: departure.trim(),
        destination: destination.trim(),
        days: days || "2",
        preferences: preferences.length ? preferences : ["自然风光", "美食"],
      });
      setLoginPromptOpen(true);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const request: TripRequest = {
      departure: departure.trim(),
      destination: destination.trim(),
      days: Number(days) || 2,
      preferences: preferences.length ? preferences : ["自然风光", "美食"],
    };
    const trip = generateMockTrip(request);
    addTrip(trip);
    setLoading(false);
    router.push(`/guide/${trip.id}`);
  };

  const togglePreference = (p: string) => {
    setPreferences((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  return (
    <>
      <LoginPromptModal open={loginPromptOpen} onOpenChange={setLoginPromptOpen} />
    <Card className="mx-auto max-w-lg">
      <CardHeader>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">生成我的攻略</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">填写行程信息，系统将生成特斯拉专属攻略</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="departure" className="text-zinc-600 dark:text-zinc-300">出发地</Label>
            <Input
              id="departure"
              placeholder="如：上海"
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="destination" className="text-zinc-600 dark:text-zinc-300">目的地</Label>
            <Input
              id="destination"
              placeholder="如：杭州"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-600 dark:text-zinc-300">出行天数</Label>
            <Select
              value={days}
              onChange={(e) => setDays(e.target.value)}
            >
              {[1, 2, 3, 4, 5, 7].map((d) => (
                <option key={d} value={String(d)}>
                  {d} 天
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-600 dark:text-zinc-300">旅行偏好（可多选）</Label>
            <div className="flex flex-wrap gap-2">
              {PREFERENCE_OPTIONS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePreference(p)}
                  className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                    preferences.includes(p)
                      ? "border-[#cc0000] bg-[#cc0000]/20 text-[#cc0000]"
                      : "border-zinc-300 bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:border-white/20 dark:bg-white/5 dark:text-zinc-400 dark:hover:bg-white/10"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={loading || !departure.trim() || !destination.trim()}
          >
            {loading ? "正在生成攻略…" : "生成攻略"}
          </Button>
        </form>
      </CardContent>
    </Card>
    </>
  );
}

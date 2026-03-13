"use client";

import Link from "next/link";
import { useLocalTrips } from "@/hooks/useLocalTrips";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { MapPin } from "@/components/icons";

export default function MyTripsPage() {
  const { trips } = useLocalTrips();

  const statusLabel = {
    draft: "攻略已生成",
    ongoing: "进行中",
    completed: "已完成",
  } as const;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">我的行程</h1>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">管理你的旅行攻略与行程</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {trips.map((trip) => (
          <Card key={trip.id} className="transition-colors hover:border-[#cc0000]/30">
            <CardHeader className="pb-2">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                {trip.request.departure} → {trip.request.destination}
              </h3>
              <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-4 w-4" />
                {trip.request.days} 天 · {trip.totalDistanceKm} km
              </div>
              <p className="text-xs text-zinc-500">
                {formatDate(trip.createdAt)} · {statusLabel[trip.status]}
              </p>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Link href={`/guide/${trip.id}`}>
                <Button size="sm">查看攻略</Button>
              </Link>
              {trip.status === "ongoing" && (
                <Link href={`/trip/${trip.id}`}>
                  <Button size="sm" variant="secondary">继续行程</Button>
                </Link>
              )}
              {trip.status === "completed" && (
                <Link href={`/summary/${trip.id}`}>
                  <Button size="sm" variant="outline">查看总结</Button>
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      {trips.length === 0 && (
        <p className="py-12 text-center text-zinc-500">暂无行程，去首页生成攻略吧</p>
      )}
    </div>
  );
}

"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useLocalTrips } from "@/hooks/useLocalTrips";
import { getTripById as getMockTrip } from "@/lib/mock-data";
import { buildSummary } from "@/lib/summary";
import { Button } from "@/components/ui/button";
import { SummaryStats } from "@/components/summary/SummaryStats";
import { PublishToggle } from "@/components/summary/PublishToggle";

export default function SummaryPage() {
  const params = useParams();
  const id = params.id as string;
  const { getTripById, setVisibility } = useLocalTrips();
  const trip = getTripById(id) ?? getMockTrip(id);

  if (!trip) {
    return (
      <div className="py-12 text-center">
        <p className="text-zinc-500 dark:text-zinc-400">未找到该行程总结</p>
        <Link href="/" className="mt-4 inline-block text-[#cc0000] hover:underline">
          返回首页
        </Link>
      </div>
    );
  }

  const summary = buildSummary(trip);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">行程总结</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {trip.request.departure} → {trip.request.destination}
          </p>
        </div>
        <Link href="/square">
          <Button variant="outline">去攻略广场</Button>
        </Link>
      </div>

      <SummaryStats trip={trip} summary={summary} />
      <PublishToggle
        visibility={trip.visibility}
        onToggle={(visibility) => setVisibility(trip.id, visibility)}
      />
    </div>
  );
}

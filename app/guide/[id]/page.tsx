"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useLocalTrips } from "@/hooks/useLocalTrips";
import { getTripById as getMockTrip } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { EquipmentList } from "@/components/guide/EquipmentList";
import { ScenicSpots } from "@/components/guide/ScenicSpots";
import { FoodSpots } from "@/components/guide/FoodSpots";
import { CostSummary } from "@/components/guide/CostSummary";
import { DestinationGuide } from "@/components/guide/DestinationGuide";

export default function GuidePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { getTripById, startTrip } = useLocalTrips();
  const trip = getTripById(id) ?? getMockTrip(id);

  if (!trip) {
    return (
      <div className="py-12 text-center">
        <p className="text-zinc-500 dark:text-zinc-400">未找到该攻略</p>
        <Link href="/" className="mt-4 inline-block text-[#cc0000] hover:underline">
          返回首页
        </Link>
      </div>
    );
  }

  const handleStartTrip = () => {
    startTrip(trip.id);
    router.push(`/trip/${trip.id}`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            {trip.request.departure} → {trip.request.destination} {trip.request.days} 日游
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            攻略已生成 · 预计 {trip.totalDistanceKm} km
          </p>
        </div>
        {trip.status === "draft" && (
          <Button size="lg" onClick={handleStartTrip}>
            开始行程
          </Button>
        )}
        {trip.status === "ongoing" && (
          <Link href={`/trip/${trip.id}`}>
            <Button size="lg" variant="secondary">进入行程</Button>
          </Link>
        )}
        {trip.status === "completed" && (
          <Link href={`/summary/${trip.id}`}>
            <Button size="lg" variant="outline">查看总结</Button>
          </Link>
        )}
      </div>

      <EquipmentList items={trip.equipment} />
      <CostSummary
        totalDistanceKm={trip.totalDistanceKm}
        estimatedElectricityCost={trip.estimatedElectricityCost}
        estimatedFoodCost={trip.estimatedFoodCost}
      />
      <ScenicSpots spots={trip.spots} />
      <FoodSpots spots={trip.spots} />
      <DestinationGuide content={trip.destinationGuide} />
    </div>
  );
}

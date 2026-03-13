"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useLocalTrips } from "@/hooks/useLocalTrips";
import { getTripById as getMockTrip } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ArrivalChecklist } from "@/components/trip/ArrivalChecklist";
import { TripProgress } from "@/components/trip/TripProgress";

export default function TripPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { getTripById, updateSpot, completeTrip } = useLocalTrips();
  const trip = getTripById(id) ?? getMockTrip(id);

  if (!trip) {
    return (
      <div className="py-12 text-center">
        <p className="text-zinc-500 dark:text-zinc-400">未找到该行程</p>
        <Link href="/" className="mt-4 inline-block text-[#cc0000] hover:underline">
          返回首页
        </Link>
      </div>
    );
  }

  const handleArrive = (spotId: string, arrived: boolean) => {
    updateSpot(trip.id, spotId, {
      arrivedAt: arrived ? new Date().toISOString() : undefined,
    });
  };

  const handleCostChange = (spotId: string, cost: number | undefined) => {
    updateSpot(trip.id, spotId, { actualCost: cost });
  };

  const handleEndTrip = () => {
    completeTrip(trip.id);
    router.push(`/summary/${trip.id}`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">我的行程</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {trip.request.departure} → {trip.request.destination}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/guide/${trip.id}`}>
            <Button variant="outline">查看攻略</Button>
          </Link>
          <Button variant="secondary" onClick={handleEndTrip}>
            结束行程并生成总结
          </Button>
        </div>
      </div>

      <TripProgress trip={trip} />
      <ArrivalChecklist
        spots={trip.spots}
        onArrive={handleArrive}
        onCostChange={handleCostChange}
      />
    </div>
  );
}

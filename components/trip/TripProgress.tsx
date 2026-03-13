import { Card, CardContent } from "@/components/ui/card";
import type { Trip } from "@/lib/types";

interface TripProgressProps {
  trip: Trip;
}

export function TripProgress({ trip }: TripProgressProps) {
  const visited = trip.spots.filter((s) => s.arrivedAt).length;
  const total = trip.spots.length;
  const percent = total ? Math.round((visited / total) * 100) : 0;
  const totalActualFood = trip.spots.reduce(
    (sum, s) => sum + (s.actualCost ?? 0),
    0
  );

  return (
    <Card className="border-white/10 bg-white/5">
      <CardContent className="pt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-zinc-400">行程进度</p>
            <p className="text-2xl font-bold text-white">
              {visited} / {total} 个推荐点
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#cc0000] transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
          <div>
            <p className="text-sm text-zinc-400">已记录餐饮花销</p>
            <p className="text-2xl font-bold text-white">¥{totalActualFood}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

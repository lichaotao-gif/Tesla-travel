import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MapPin, Utensils } from "@/components/icons";
import type { TripSpot } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface FoodSpotsProps {
  spots: TripSpot[];
}

export function FoodSpots({ spots }: FoodSpotsProps) {
  const food = spots.filter((s) => s.type === "food");
  if (!food.length) return null;
  return (
    <Card>
      <CardHeader>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
          <Utensils className="h-5 w-5 text-[#cc0000]" />
          沿途美食推荐
        </h3>
      </CardHeader>
      <CardContent className="space-y-4">
        {food.map((s) => (
          <div key={s.id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/5">
            <div className="mb-1 font-medium text-zinc-900 dark:text-white">{s.name}</div>
            {s.location && (
              <div className="mb-2 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3" />
                {s.location}
              </div>
            )}
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{s.description}</p>
            {s.estimatedCost != null && s.estimatedCost > 0 && (
              <p className="mt-2 text-sm text-zinc-500">预估费用 {formatCurrency(s.estimatedCost)}</p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Route, Zap, UtensilsCrossed, MapPin } from "@/components/icons";
import type { Trip, TripSummary } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface SummaryStatsProps {
  trip: Trip;
  summary: TripSummary;
}

export function SummaryStats({ trip, summary }: SummaryStatsProps) {
  const items = [
    { label: "总里程", value: `${summary.totalDistanceKm} km`, icon: Route },
    { label: "电费", value: formatCurrency(summary.totalElectricityCost), icon: Zap },
    { label: "餐饮花销", value: formatCurrency(summary.totalFoodCost), icon: UtensilsCrossed },
    { label: "到达点数", value: `${summary.spotsVisited} / ${summary.spotsTotal}`, icon: MapPin },
  ];

  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">行程总结</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {trip.request.departure} → {trip.request.destination} · {trip.request.days} 天
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-center dark:border-white/10 dark:bg-white/5"
            >
              <Icon className="mb-2 h-6 w-6 text-[#cc0000]" />
              <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
              <div className="text-lg font-semibold text-zinc-900 dark:text-white">{value}</div>
            </div>
          ))}
        </div>
        {summary.timeline.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">时间线</h4>
            <ul className="space-y-2">
              {summary.timeline.map((t, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-lg bg-zinc-100 px-3 py-2 text-sm dark:bg-white/5"
                >
                  <span className="text-zinc-900 dark:text-white">{t.spotName}</span>
                  <span className="text-zinc-500 dark:text-zinc-400">
                    {new Date(t.arrivedAt).toLocaleString("zh-CN")}
                    {t.cost != null && t.cost > 0 && (
                      <span className="ml-2 text-[#cc0000]">¥{t.cost}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

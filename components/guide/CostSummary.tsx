import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Zap, UtensilsCrossed, Route } from "@/components/icons";
import { formatCurrency } from "@/lib/utils";

interface CostSummaryProps {
  totalDistanceKm: number;
  estimatedElectricityCost: number;
  estimatedFoodCost: number;
}

export function CostSummary({
  totalDistanceKm,
  estimatedElectricityCost,
  estimatedFoodCost,
}: CostSummaryProps) {
  const items = [
    { label: "预计公里数", value: `${totalDistanceKm} km`, icon: Route },
    { label: "预计电费", value: formatCurrency(estimatedElectricityCost), icon: Zap },
    { label: "预计餐饮花销", value: formatCurrency(estimatedFoodCost), icon: UtensilsCrossed },
  ];
  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">费用预估</h3>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-3">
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
      </CardContent>
    </Card>
  );
}

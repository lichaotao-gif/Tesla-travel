import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle2 } from "@/components/icons";

interface EquipmentListProps {
  items: string[];
}

export function EquipmentList({ items }: EquipmentListProps) {
  return (
    <Card className="border-white/10 bg-white/5">
      <CardHeader>
        <h3 className="text-lg font-semibold text-white">行前装备清单</h3>
        <p className="text-sm text-zinc-400">建议出发前逐项核对</p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2 text-sm text-zinc-300"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#cc0000]" />
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

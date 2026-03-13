import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Route, MapPin, Calendar } from "@/components/icons";
import type { PublicGuideItem } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface GuideCardProps {
  guide: PublicGuideItem;
}

export function GuideCard({ guide }: GuideCardProps) {
  return (
    <Link href={`/guide/${guide.id}`}>
      <Card className="transition-colors hover:border-[#cc0000]/30 dark:hover:bg-white/10">
        <CardHeader className="pb-2">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{guide.title}</h3>
          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {guide.departure} → {guide.destination}
            </span>
            <span className="flex items-center gap-1">
              <Route className="h-4 w-4" />
              {guide.totalDistanceKm} km
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(guide.createdAt)}
            </span>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-sm text-zinc-500">
            {guide.spotsCount} 个推荐点 · {guide.days} 天
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BookOpen } from "@/components/icons";

interface DestinationGuideProps {
  content: string;
}

export function DestinationGuide({ content }: DestinationGuideProps) {
  return (
    <Card className="border-white/10 bg-white/5">
      <CardHeader>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
          <BookOpen className="h-5 w-5 text-[#cc0000]" />
          目的地攻略
        </h3>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-300">
          {content}
        </p>
      </CardContent>
    </Card>
  );
}

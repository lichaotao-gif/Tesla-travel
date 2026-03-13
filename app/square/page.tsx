import { getPublicGuides } from "@/lib/mock-data";
import { GuideCard } from "@/components/square/GuideCard";

export default function SquarePage() {
  const guides = getPublicGuides();

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">攻略广场</h1>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">查看其他特斯拉车主公开的旅行攻略</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => (
          <GuideCard key={guide.id} guide={guide} />
        ))}
      </div>
      {guides.length === 0 && (
        <p className="py-12 text-center text-zinc-500">暂无公开攻略</p>
      )}
    </div>
  );
}

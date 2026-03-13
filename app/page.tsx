import { Hero } from "@/components/home/Hero";
import { SearchForm } from "@/components/home/SearchForm";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <Hero />
      <SearchForm />
    </div>
  );
}

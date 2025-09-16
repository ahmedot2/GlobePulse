import { SearchClient } from "@/components/globepulse/search-client";
import { getAllItems, travelCategories } from "@/lib/data";

export const metadata = {
  title: "Search | GlobePulse",
  description: "Search our entire travel directory.",
};

export default function SearchPage() {
  const allItems = getAllItems();
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 md:px-6 lg:py-12">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
          Search Directory
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
          Find exactly what you&apos;re looking for in our comprehensive travel rankings.
        </p>
      </div>
      <SearchClient allItems={allItems} categories={travelCategories} />
    </div>
  );
}

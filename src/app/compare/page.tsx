import { ComparisonTool } from "@/components/globepulse/comparison-tool";
import { getAllItems, travelCategories } from "@/lib/data";
import { TravelItem } from "@/lib/types";

export const metadata = {
  title: "Comparison Tool | GlobePulse",
  description: "Compare top travel options side-by-side. Make the best choice for your 2025 adventures.",
};

export default function ComparePage() {
  const allItems: TravelItem[] = getAllItems();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 md:px-6 lg:py-12">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
          Travel Comparison Tool
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
          Select any two items from our directory to see how they stack up.
        </p>
      </div>

      <ComparisonTool allItems={allItems} categories={travelCategories} />
    </div>
  );
}

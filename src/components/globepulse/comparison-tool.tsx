"use client";

import { useState, useMemo } from "react";
import type { TravelItem, TravelCategory } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Trophy } from "lucide-react";

export function ComparisonTool({
  allItems,
  categories,
}: {
  allItems: TravelItem[];
  categories: TravelCategory[];
}) {
  const [item1Id, setItem1Id] = useState<string | null>(null);
  const [item2Id, setItem2Id] = useState<string | null>(null);

  const item1 = useMemo(() => allItems.find((i) => i.id === item1Id), [allItems, item1Id]);
  const item2 = useMemo(() => allItems.find((i) => i.id === item2Id), [allItems, item2Id]);

  const ItemSelector = ({
    selectedId,
    onSelect,
    placeholder,
  }: {
    selectedId: string | null;
    onSelect: (id: string) => void;
    placeholder: string;
  }) => (
    <Select onValueChange={onSelect} value={selectedId ?? undefined}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {categories.map((category) => (
          <div key={category.slug}>
            <p className="px-2 py-1.5 text-sm font-semibold">{category.name}</p>
            {allItems
              .filter((item) => item.categorySlug === category.slug)
              .map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
          </div>
        ))}
      </SelectContent>
    </Select>
  );

  const ItemCard = ({ item }: { item: TravelItem }) => {
    const category = categories.find(c => c.slug === item.categorySlug);
    return (
       <Card className="w-full">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{item.name}</CardTitle>
              <CardDescription>{category?.name}</CardDescription>
            </div>
            {item.rank === 1 ? (
              <div className="flex items-center gap-2 text-secondary">
                <Trophy className="h-5 w-5" />
                <span className="font-bold">#1</span>
              </div>
            ) : (
                <Badge variant="secondary">Rank #{item.rank}</Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
            <Image 
                src={`https://picsum.photos/seed/${item.id}/400/250`}
                width={400}
                height={250}
                alt={item.name}
                data-ai-hint={`${category?.name} travel`}
                className="rounded-lg object-cover w-full aspect-video"
            />
          <p className="text-muted-foreground text-sm">{item.description}</p>
          <div className="space-y-2 border-t pt-4">
            <h4 className="font-semibold">Key Stats</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              {item.stats.map((stat) => (
                <li key={stat.label}>
                  <span className="font-medium text-foreground">{stat.label}:</span> {stat.value}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    );
  };
  

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ItemSelector
          selectedId={item1Id}
          onSelect={setItem1Id}
          placeholder="Select item 1"
        />
        <ItemSelector
          selectedId={item2Id}
          onSelect={setItem2Id}
          placeholder="Select item 2"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {item1 ? (
          <ItemCard item={item1} />
        ) : (
            <Card className="w-full h-96 flex items-center justify-center border-dashed">
                <p className="text-muted-foreground">Select first item to compare</p>
            </Card>
        )}
        {item2 ? (
          <ItemCard item={item2} />
        ) : (
            <Card className="w-full h-96 flex items-center justify-center border-dashed">
                <p className="text-muted-foreground">Select second item to compare</p>
            </Card>
        )}
      </div>
    </div>
  );
}

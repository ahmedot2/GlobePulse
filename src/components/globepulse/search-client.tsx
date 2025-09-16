"use client";

import { useState, useMemo } from "react";
import Fuse from "fuse.js";
import type { TravelItem, TravelCategory } from "@/lib/types";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SearchClient({
  allItems,
  categories,
}: {
  allItems: TravelItem[];
  categories: TravelCategory[];
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(allItems, {
        keys: ["name", "description", "categorySlug"],
        threshold: 0.3,
      }),
    [allItems]
  );

  const results = useMemo(() => {
    if (!searchTerm) return [];
    return fuse.search(searchTerm);
  }, [searchTerm, fuse]);

  return (
    <div className="space-y-8">
      <div className="max-w-xl mx-auto">
        <Input
          placeholder="Search for destinations, airlines, hotels..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-lg p-6"
        />
      </div>

      {searchTerm && (
        <div>
          <h2 className="text-2xl font-bold mb-4">
            {results.length} {results.length === 1 ? "Result" : "Results"}
          </h2>
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map(({ item }) => {
                const category = categories.find(
                  (c) => c.slug === item.categorySlug
                );
                return (
                  <Card key={item.id} className="flex flex-col">
                    <CardHeader>
                      <CardTitle>{item.name}</CardTitle>
                      <CardDescription>
                        Rank #{item.rank} in{" "}
                        <Link
                          href={`/category/${item.categorySlug}`}
                          className="text-primary hover:underline"
                        >
                          {category?.name}
                        </Link>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {item.description}
                      </p>
                    </CardContent>
                    <div className="p-6 pt-0 mt-auto">
                      <Link
                        href={`/category/${item.categorySlug}#${item.id}`}
                        className="text-sm font-medium text-primary hover:underline flex items-center"
                      >
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No results found for &quot;{searchTerm}&quot;.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

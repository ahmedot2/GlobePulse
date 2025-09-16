"use client";

import { useState, useMemo } from "react";
import type { TravelItem } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, ExternalLink } from "lucide-react";
import Link from "next/link";

type SortKey = "rank" | "name";
type SortDirection = "asc" | "desc";

export function CategoryTable({ items }: { items: TravelItem[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const filteredAndSortedItems = useMemo(() => {
    let result = items.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    result.sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];

      let comparison = 0;
      if (valA > valB) {
        comparison = 1;
      } else if (valA < valB) {
        comparison = -1;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

    return result;
  }, [items, searchTerm, sortKey, sortDirection]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const SortableHeader = ({
    sortableKey,
    children,
  }: {
    sortableKey: SortKey;
    children: React.ReactNode;
  }) => (
    <TableHead>
      <Button variant="ghost" onClick={() => handleSort(sortableKey)}>
        {children}
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    </TableHead>
  );

  return (
    <div className="space-y-4">
      <Input
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="max-w-sm"
      />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <SortableHeader sortableKey="rank">Rank</SortableHeader>
              <SortableHeader sortableKey="name">Name</SortableHeader>
              <TableHead>Description</TableHead>
              <TableHead className="hidden md:table-cell">Stats</TableHead>
              <TableHead>Link</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedItems.length > 0 ? (
              filteredAndSortedItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium text-lg w-[80px]">#{item.rank}</TableCell>
                  <TableCell className="font-semibold">{item.name}</TableCell>
                  <TableCell className="max-w-[400px] text-muted-foreground">
                    {item.description}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="flex flex-col space-y-1 text-sm">
                      {item.stats.map((stat) => (
                        <div key={stat.label}>
                          <span className="font-semibold">{stat.label}:</span>{" "}
                          <span className="text-muted-foreground">{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    {item.link && (
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={item.link} target="_blank">
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

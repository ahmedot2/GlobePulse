import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Building, MapPin, Plane } from 'lucide-react';
import { featuredItems, getCategoryBySlug, travelCategories } from '@/lib/data';
import type { TravelItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const iconMap = {
  destinations: <MapPin className="h-6 w-6" />,
  airlines: <Plane className="h-6 w-6" />,
  hotels: <Building className="h-6 w-6" />,
};

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  Discover 2025&apos;s Best in Travel
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  GlobePulse is your curated guide to the top destinations,
                  airlines, and hotels. Plan your next adventure with our expert
                  rankings.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="#featured">
                    Explore Rankings
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://picsum.photos/seed/hero/600/400"
              width="600"
              height="400"
              alt="Hero"
              data-ai-hint="travel landscape"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
            />
          </div>
        </div>
      </section>

      <section id="featured" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Featured 2025 Rankings
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                A glimpse into our top-rated picks across essential travel
                categories.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-8">
            {featuredItems.map((item: TravelItem) => {
              const category = getCategoryBySlug(item.categorySlug);
              return (
                <Card
                  key={item.id}
                  className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl"
                >
                  <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      {iconMap[item.categorySlug as keyof typeof iconMap] || (
                        <MapPin className="h-6 w-6" />
                      )}
                    </div>
                    <div className="flex-1">
                      <CardTitle>{item.name}</CardTitle>
                      <CardDescription>
                        Rank #{item.rank} in {category?.name}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {item.description}
                    </p>
                  </CardContent>
                  <div className="border-t bg-transparent p-4">
                    <Button variant="ghost" asChild className="w-full justify-start">
                       <Link href={`/category/${item.categorySlug}`}>
                        View all {category?.name}
                        <ArrowRight className="ml-auto h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="categories" className="w-full py-12 md:py-24 lg:py-32 bg-card">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Explore All Categories
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Dive into our comprehensive rankings for every aspect of your 2025 travel plans.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 py-12">
            {travelCategories.map((category, index) => (
              <Link href={`/category/${category.slug}`} key={category.slug}>
                <Card className="h-full flex items-center justify-center p-4 text-center transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
                  <CardTitle className="text-base sm:text-lg">{category.name}</CardTitle>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

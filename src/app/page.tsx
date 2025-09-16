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
import MagicBento from '@/components/globepulse/magic-bento';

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
            <div className="mx-auto aspect-video overflow-hidden rounded-xl sm:w-full lg:order-last">
              <video
                src="/hero-video.mp4"
                width="600"
                height="400"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>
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
          <div className="mx-auto grid grid-cols-1 gap-4 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
            {featuredItems.map((item: TravelItem) => {
              const category = getCategoryBySlug(item.categorySlug);
              return (
                <Link href={`/category/${item.categorySlug}`} key={item.id} className="card--bento group relative flex h-full flex-col overflow-hidden rounded-lg p-6 text-left">
                   <Image
                    src={`https://picsum.photos/seed/${item.id}/400/300`}
                    alt={item.name}
                    fill
                    data-ai-hint={`${category?.name} travel`}
                    className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative z-10 flex flex-col h-full text-white">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl font-bold">{item.name}</CardTitle>
                      <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur-sm">
                        #{item.rank}
                      </Badge>
                    </div>
                    <CardDescription className="text-white/80 mt-1">
                      in {category?.name}
                    </CardDescription>
                    <p className="text-sm text-white/90 line-clamp-3 mt-4 flex-grow">
                      {item.description}
                    </p>
                    <div className="mt-auto pt-4 flex items-center text-sm font-medium">
                      View all {category?.name}
                      <ArrowRight className="ml-auto h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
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
          <MagicBento 
            categories={travelCategories}
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="222, 83%, 12%"
          />
        </div>
      </section>
    </div>
  );
}

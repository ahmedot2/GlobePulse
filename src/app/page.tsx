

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
import { ArrowRight, Building, MapPin, Plane, Trophy } from 'lucide-react';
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
       <section className="relative w-full h-screen overflow-hidden">
        <video
          src="/hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          Your browser does not support the video tag.
        </video>
        <div className="relative z-10 flex flex-col items-start justify-end h-full text-left text-white bg-black/50 p-8 md:p-12 lg:p-16">
          <div className="space-y-4 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl xl:text-7xl/none font-headline">
              Discover 2025&apos;s Best in Travel
            </h1>
            <p className="text-white/80 md:text-xl">
              <span className="font-bold text-white">GlobePulse</span> is your curated guide to the top destinations,
              airlines, and hotels. Plan your next adventure with our expert
              rankings.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-2 min-[400px]:flex-row">
            <Button asChild size="lg">
              <Link href="#featured">
                Explore Rankings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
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
            {featuredItems.map((item: TravelItem, index) => {
              const category = getCategoryBySlug(item.categorySlug);
              const imageFilenames = ['featured-airline.jpg', 'featured-destination.jpg', 'featured-hotel.jpg'];
              return (
                <Link href={`/category/${item.categorySlug}`} key={item.id} className="card--bento group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-lg p-6 text-left">
                   <Image
                    src={`/${imageFilenames[index]}?v=1`}
                    alt={item.name}
                    fill
                    data-ai-hint={`${category?.name} travel`}
                    className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="relative z-10 flex flex-col h-full text-white">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl font-bold">{item.name}</CardTitle>
                      {item.rank === 1 ? (
                        <div className="flex items-center gap-2 text-white bg-gradient-to-br from-yellow-400 to-yellow-600 border border-yellow-500 backdrop-blur-sm rounded-full px-3 py-1 text-sm shadow-lg">
                          <Trophy className="h-4 w-4" />
                          <span className="font-bold">#1</span>
                        </div>
                      ) : (
                         <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur-sm">
                            #{item.rank}
                         </Badge>
                      )}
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

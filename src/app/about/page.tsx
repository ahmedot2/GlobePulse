export const metadata = {
  title: "About Us | GlobePulse",
  description: "Learn more about GlobePulse, your curated guide to the best in travel for 2025.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:px-6 lg:py-16">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
          About GlobePulse
        </h1>
        <p className="text-lg text-muted-foreground md:text-xl">
          Your trusted compass for navigating the world of travel in 2025.
        </p>
        <div className="prose prose-lg max-w-none text-foreground dark:prose-invert">
          <p>
            At GlobePulse, we believe that travel has the power to transform. It opens our minds, connects us with diverse cultures, and creates lifelong memories. In a world with endless options, finding the truly exceptional experiences can be overwhelming. That&apos;s where we come in.
          </p>
          <p>
            Our mission is simple: to provide clear, unbiased, and expertly curated rankings of the best the travel world has to offer. From the most reliable airlines to the most breathtaking destinations, we cut through the noise to bring you what truly matters.
          </p>
          <h2 className="font-headline">Our Methodology</h2>
          <p>
            We pride ourselves on a rigorous and transparent ranking process. Our team of travel experts and data analysts synthesizes information from hundreds of sources, including prestigious awards, user reviews, market data, and on-the-ground insights. We distill this complex data into easy-to-understand rankings that you can trust to plan your next adventure.
          </p>
          <h2 className="font-headline">The 2025 Edition</h2>
          <p>
            This year, we&apos;ve analyzed the latest trends to bring you the definitive guide for 2025. Whether you&apos;re a seasoned globetrotter or planning your first big trip, GlobePulse is here to inspire and guide your journey.
          </p>
        </div>
      </div>
    </div>
  );
}

import { getCategoryBySlug, getItemsByCategory, getTopPicks } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CategoryTable } from "@/components/globepulse/category-table";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) {
    return {
      title: "Category Not Found",
    };
  }
  return {
    title: `${category.name} Rankings | GlobePulse`,
    description: `Explore the top ${category.name} for 2025. ${category.description}`,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  const items = getItemsByCategory(params.slug);
  const topPicks = getTopPicks(params.slug, 3);

  if (!category || !items) {
    notFound();
  }

  const faqs = [
    {
      question: `How are these ${category.name} ranked?`,
      answer: "Our rankings are compiled based on a variety of factors including user reviews, expert opinions, value for money, and overall quality of service. We use a proprietary algorithm to ensure impartiality and accuracy.",
    },
    {
      question: "How often are the rankings updated?",
      answer: "The rankings are updated annually to reflect the latest trends and data. This list is for 2025.",
    },
    {
      question: "Can I suggest a new entry?",
      answer: "We are always open to suggestions. Please contact us via our feedback form with your recommendation, and our team will review it for future consideration.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12 pt-24 md:pt-32">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
          Top {category.name} of 2025
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
          {category.description}
        </p>
      </div>

      <section className="my-12 md:my-24">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center mb-8 font-headline">
          Editor&apos;s Top Picks
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {topPicks.map((pick) => (
            <Card key={pick.id} className="overflow-hidden">
                <Image
                    src={`/${pick.categorySlug}-${pick.rank}.jpg?ver=123`}
                    alt={pick.name}
                    width={400}
                    height={250}
                    data-ai-hint={`${category.name} travel`}
                    className={cn(
                      "w-full h-auto",
                      pick.rank === 1 && "h-[250px] object-cover"
                    )}
                />
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {pick.name}
                  {pick.rank === 1 ? (
                    <div className="flex items-center gap-2 text-yellow-500">
                      <Trophy className="h-5 w-5" />
                      <span className="font-bold text-yellow-500">#1</span>
                    </div>
                  ) : pick.rank === 2 ? (
                    <div className="flex items-center gap-2 text-slate-400">
                      <Medal className="h-5 w-5" />
                      <span className="font-bold">#2</span>
                    </div>
                  ): pick.rank === 3 ? (
                    <div className="flex items-center gap-2 text-orange-400">
                      <Award className="h-5 w-5" />
                      <span className="font-bold">#3</span>
                    </div>
                  ) : (
                    <Badge variant="outline">Rank #{pick.rank}</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {pick.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="my-12">
         <CategoryTable items={items} />
      </div>

      <section className="my-12 md:my-24 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center mb-8 font-headline">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}

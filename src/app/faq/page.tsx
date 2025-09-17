import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = {
  title: "FAQ | GlobePulse",
  description: "Frequently Asked Questions about GlobePulse rankings and methodology.",
};

const faqs = [
  {
    question: "How are the rankings on GlobePulse determined?",
    answer: "Our rankings are compiled based on a variety of factors including user reviews, expert opinions, value for money, and overall quality of service. We use a proprietary algorithm that synthesizes data from multiple reputable sources to ensure impartiality and accuracy.",
  },
  {
    question: "How often are the rankings updated?",
    answer: "The rankings are updated annually to reflect the latest trends, data, and industry awards. The current set of rankings is for the year 2025.",
  },
  {
    question: "Can I suggest a new entry or category for your rankings?",
    answer: "Absolutely. We are always open to suggestions from our community. Please use the contact form to send us your recommendation, and our team will review it for future consideration.",
  },
  {
    question: "Is GlobePulse free to use?",
    answer: "Yes, all our rankings and guides are completely free for all users. Our mission is to make travel planning easier and more accessible for everyone.",
  },
  {
    question: "Do you receive commissions from the links on your site?",
    answer: "Some of the external links on our website may be affiliate links. This means if you click on the link and make a purchase, we may receive a small commission at no extra cost to you. This helps support our work and keep the platform free.",
  },
];

export default function FAQPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:px-6 lg:py-16">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
          Frequently Asked Questions
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
          Find answers to common questions about our platform and rankings.
        </p>
      </div>

      <section className="my-12 md:my-16">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-lg">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = {
  title: "Contact Us | GlobePulse",
  description: "Get in touch with the GlobePulse team.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 md:px-6 lg:py-16">
      <div className="space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
          Contact Us
        </h1>
        <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
          Have a question, a suggestion, or a partnership inquiry? We&apos;d love to hear from you.
        </p>
      </div>
      <form className="mt-12 space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Your Name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="your@email.com" required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" placeholder="What's this about?" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" placeholder="Your message..." required rows={6} />
        </div>
        <div className="text-center">
          <Button type="submit" size="lg">Send Message</Button>
        </div>
      </form>
    </div>
  );
}

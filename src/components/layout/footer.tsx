import Link from "next/link";
import { Globe } from "lucide-react";
import { NewsletterForm } from "@/components/globepulse/newsletter-form";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Globe className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">GlobePulse</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your curated guide to the best in travel for 2025.
            </p>
             <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} GlobePulse. All Rights Reserved.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:col-span-2">
            <div className="space-y-4">
              <h4 className="font-semibold">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/category/winter-destinations" className="text-muted-foreground hover:text-foreground">Destinations</Link></li>
                <li><Link href="/category/airlines" className="text-muted-foreground hover:text-foreground">Airlines</Link></li>
                <li><Link href="/category/hotel-chains" className="text-muted-foreground hover:text-foreground">Hotel Chains</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
                <li><Link href="/faq" className="text-muted-foreground hover:text-foreground">FAQ</Link></li>
              </ul>
            </div>
            <div className="space-y-4 col-span-2 md:col-span-1">
              <h4 className="font-semibold">Stay Updated</h4>
              <p className="text-sm text-muted-foreground">
                Sign up for our newsletter to get the latest travel insights.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

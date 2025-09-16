# **App Name**: GlobePulse

## Core Features:

- Travel Directory Display: Display a curated directory of top-ranked travel destinations, airlines, hotels, and more for 2025. Pull data from markdown files and seed Firestore with this on app deployment.
- Category Pages: Create dynamic category pages that present data sourced from Firestore. The data will come from markdown documents. Include sortable columns, expandable rows, and SEO-boosting sections.
- Search and Filter: Allow users to search the travel directory using Fuse.js to include category and stat filters.
- Newsletter Signup: Enable users to sign up for a travel newsletter with emails stored in Firestore.
- Comparison Tools: Provide a basic interactive page with multi-category comparators (e.g., airlines vs. booking apps).
- Dark Mode Toggle: Give users the option to switch between light and dark color themes.

## Style Guidelines:

- Primary color: White (#FFFFFF) background for a clean, minimalist look.
- Background color: Light gray (#F5F5F5) for cards and sections to provide contrast.
- Accent color: Deep blue (#001F3F) for navigation and key elements to add a touch of sophistication.  A small amount of Warm gold (#D4AF37) should be used sparingly, for highlights or call-to-action items.
- Body and headline font: 'Inter' (sans-serif) for a modern and readable design, consistent with Swiss style.
- Grid-based layout: Implement a 12-column CSS Grid (Tailwind grid-cols-12) for structured content arrangement.
- Use simple, geometric icons that complement the Swiss style. These are for visual cues only.
- Subtle animations: Implement micro-interactions with Framer Motion for smooth transitions on hovers and accordion FAQ expansions.
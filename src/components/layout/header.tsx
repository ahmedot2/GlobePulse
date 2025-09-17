import Link from 'next/link';
import { Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "@/components/ui/sheet"
import { travelCategories } from '@/lib/data';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';


export default function Header() {
  const navLinkClasses = "transition-colors hover:text-foreground/80 text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]";
  
  return (
    <header className="absolute top-0 z-50 w-full">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">GlobePulse</span>
          </Link>
        </div>
        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={`${navLinkClasses} px-2 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0`}>Categories</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <ScrollArea className="h-[400px] w-[350px] rounded-md border p-4">
                {travelCategories.map(category => (
                  <DropdownMenuItem key={category.slug} asChild>
                    <Link href={`/category/${category.slug}`}>{category.name}</Link>
                  </DropdownMenuItem>
                ))}
              </ScrollArea>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href="/compare"
            className={navLinkClasses}
          >
            Compare
          </Link>
          <Link
            href="/search"
            className={navLinkClasses}
          >
            Search
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
            <div className="md:hidden">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <Menu className="text-white [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.5))]"/>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-full max-w-sm">
                        <SheetHeader>
                            <SheetTitle>Navigation</SheetTitle>
                        </SheetHeader>
                        <ScrollArea className="h-[calc(100%-4rem)]">
                            <nav className="flex flex-col space-y-4 text-lg font-medium p-4">
                                <Link href="/compare" className="transition-colors hover:text-foreground/80 text-foreground">Compare</Link>
                                <Link href="/search" className="transition-colors hover:text-foreground/80 text-foreground">Search</Link>
                                <Separator />
                                <h3 className="font-semibold">Categories</h3>
                                {travelCategories.map(category => (
                                    <Link key={category.slug} href={`/category/${category.slug}`} className="transition-colors hover:text-foreground/80 text-muted-foreground text-base">
                                        {category.name}
                                    </Link>
                                ))}
                            </nav>
                        </ScrollArea>
                    </SheetContent>
                </Sheet>
            </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

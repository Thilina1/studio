'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import React from 'react';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/accommodations', label: 'ACCOMMODATIONS' },
  { href: '/dining', label: 'DINING' },
  { href: '/experiences', label: 'EXPERIENCES' },
  { href: '/facilities', label: 'FACILITIES' },
  { href: '/offers', label: 'OFFERS' },
  { href: '/gallery', label: 'GALLERY' },
  { href: '/collection', label: 'COLLECTION' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="absolute top-0 z-50 w-full bg-white/90">
      <div className="container flex h-24 items-center justify-between mx-auto px-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-headline text-5xl font-normal tracking-wider text-red-700">
            W15
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold tracking-wider">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'relative text-black/70 transition-colors hover:text-black after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100',
                pathname === link.href && 'text-black after:scale-x-100'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
           <Button className="hidden md:inline-flex rounded-none bg-primary text-primary-foreground font-semibold tracking-wider">
            CHECK RATES
          </Button>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open Menu">
                  <Menu className="h-8 w-8" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[80vw]">
                <nav className="flex flex-col gap-6 mt-10">
                  {navLinks.map((link) => (
                     <SheetClose asChild key={link.href}>
                        <Link
                        href={link.href}
                        className={cn("text-xl font-medium",
                        pathname === link.href ? 'text-primary' : 'text-foreground/80 hover:text-primary transition-colors'
                        )}
                        >
                        {link.label}
                        </Link>
                    </SheetClose>
                  ))}
                   <Button className="rounded-none bg-primary text-primary-foreground font-semibold tracking-wider mt-4">
                      CHECK RATES
                    </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

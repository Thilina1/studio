import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  ArrowRight,
  CalendarCheck,
  UtensilsCrossed,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    title: 'Your Reservation',
    description: 'View and manage your booking details.',
    href: '/reservation',
    icon: <CalendarCheck className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Room Service',
    description: 'Order meals and refreshments to your room.',
    href: '/room-service',
    icon: <UtensilsCrossed className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Hotel Amenities',
    description: 'Explore our facilities and services.',
    href: '/amenities',
    icon: <Sparkles className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Contact Staff',
    description: 'Get in touch with us for any assistance.',
    href: '/contact',
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-lobby');

  return (
    <div className="flex flex-col">
      <section className="relative h-[70vh] min-h-[500px] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-5xl md:text-7xl font-black drop-shadow-lg">
            Welcome to Your Oasis
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200 drop-shadow-md">
            Experience unparalleled luxury and comfort at StayHaven. Your
            perfect getaway starts here.
          </p>
          <Button asChild size="lg" className="mt-8 rounded-full">
            <Link href="#features">
              Explore Your Stay <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="features" className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">At Your Service</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a memorable stay is just a tap away.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="block group"
              >
                <Card className="h-full bg-card p-6 rounded-xl border-2 border-transparent hover:border-primary transition-all duration-300 shadow-md hover:shadow-primary/20 hover:-translate-y-2">
                  <CardContent className="p-0 flex flex-col items-start justify-start space-y-4">
                    {feature.icon}
                    <h3 className="font-headline text-2xl font-bold">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground flex-grow">
                      {feature.description}
                    </p>
                    <div className="flex items-center text-primary font-bold">
                      <span>Explore</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

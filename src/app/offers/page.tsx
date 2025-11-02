
'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tag } from 'lucide-react';

const offerDetails = [
    {
      title: 'Early Bird Discount',
      description: 'Book your stay 30 days in advance and receive a 15% discount on your booking. Perfect for planners!',
      validity: 'Valid until Dec 31, 2024'
    },
    {
      title: 'Honeymoon Package',
      description: 'Celebrate your love with our special honeymoon package, including a romantic dinner, couples spa treatment, and a bottle of champagne.',
      validity: 'Ongoing offer'
    },
    {
      title: 'Weekend Getaway',
      description: 'Enjoy a 3-night stay for the price of 2. This offer is valid for Friday, Saturday, and Sunday check-ins.',
      validity: 'Valid on weekends'
    }
];

export default function OffersPage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'accommodation-2');

  return (
    <div className="flex flex-col">
      <section className="relative h-[50vh] min-h-[400px] w-full">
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
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 w-full px-4 flex items-center justify-center">
            <div className="flex flex-col items-center justify-center">
                <h1 className="font-headline text-5xl md:text-7xl tracking-wider font-normal text-white/90">
                    Special Offers
                </h1>
            </div>
        </div>
      </section>

      <div className="bg-background">
        <div className="py-8">
            <BookingForm />
        </div>
      </div>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-primary tracking-widest mb-4">EXCLUSIVE OFFERS</p>
          <h2 className="font-headline text-4xl text-foreground mb-6">Make Your Stay Even More Special</h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Take advantage of our exclusive offers and packages, designed to provide you with exceptional value and an unforgettable experience at Victoria Retreat.
          </p>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {offerDetails.map((offer, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Tag className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">{offer.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{offer.description}</CardDescription>
                </CardContent>
                <CardFooter className="flex flex-col items-start">
                   <p className="text-xs text-muted-foreground mb-4">{offer.validity}</p>
                   <Button className="bg-primary text-primary-foreground rounded-sm font-semibold tracking-wider hover:bg-primary/90 w-full">
                        BOOK OFFER
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

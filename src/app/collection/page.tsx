
'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';

export default function CollectionPage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'about-us-image');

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
                    Our Collection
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
          <p className="text-primary tracking-widest mb-4">VICTORIA COLLECTION</p>
          <h2 className="font-headline text-4xl text-foreground mb-6">A Curated Selection of Luxury Retreats</h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            The Victoria Collection represents a portfolio of unique, handpicked properties that share a commitment to luxury, heritage, and exceptional hospitality. Each destination offers a distinct experience, rooted in its local culture and natural beauty.
          </p>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
            <p className="text-lg text-muted-foreground">More retreats coming soon...</p>
        </div>
      </section>
    </div>
  );
}

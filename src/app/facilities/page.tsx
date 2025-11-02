
'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';
import { Button } from '@/components/ui/button';
import { Wind, Droplets, Dumbbell } from 'lucide-react';

const facilityDetails = [
    {
      icon: Droplets,
      title: 'Swimming Pool',
      description: 'Relax and rejuvenate in our stunning infinity pool, offering panoramic views of the surrounding hills and lush tea plantations.'
    },
    {
      icon: Wind,
      title: 'Spa & Wellness',
      description: 'Indulge in a range of traditional Ayurvedic treatments and wellness therapies designed to soothe your body and mind.'
    },
    {
      icon: Dumbbell,
      title: 'Fitness Center',
      description: 'Stay active during your retreat with our modern, fully-equipped fitness center, available to all guests.'
    }
];

export default function FacilitiesPage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-estate');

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
            data-ai-hint={heroimage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 w-full px-4 flex items-center justify-center">
            <div className="flex flex-col items-center justify-center">
                <h1 className="font-headline text-5xl md:text-7xl tracking-wider font-normal text-white/90">
                    Facilities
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
          <p className="text-primary tracking-widest mb-4">OUR FACILITIES</p>
          <h2 className="font-headline text-4xl text-foreground mb-6">Designed for Your Comfort</h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            At Victoria Retreat, we provide a range of facilities to ensure your stay is comfortable, relaxing, and memorable. From our tranquil spa to our state-of-the-art fitness center, every detail is crafted to enhance your experience.
          </p>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            {facilityDetails.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <div key={index} className="text-center p-8 bg-background shadow-lg rounded-lg">
                  <div className="flex justify-center mb-6">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <Icon className="h-10 w-10 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-headline text-2xl text-foreground mb-4">{facility.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

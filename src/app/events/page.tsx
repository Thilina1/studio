
'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

const eventDetails = [
    {
      id: 'event-wedding',
      title: 'Weddings',
      description: 'Host your dream wedding amidst the stunning landscapes of our retreat, with tailored packages to make your day unforgettable.'
    },
    {
      id: 'event-conference',
      title: 'Conferences',
      description: 'Our state-of-the-art facilities and serene environment make for a productive and inspiring corporate event.'
    },
    {
      id: 'event-party',
      title: 'Private Parties',
      description: 'Celebrate your special occasions with us. We offer bespoke services for birthdays, anniversaries, and private gatherings.'
    }
];

export default function EventsPage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'event-wedding');
  const eventImages = PlaceHolderImages.filter(p => p.id.startsWith('event-'));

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
                    Events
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
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.2em] text-muted-foreground">MEMORABLE</p>
            <h2 className="font-headline text-4xl text-foreground mt-2">EVENTS</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {eventDetails.map((event) => {
              const image = eventImages.find(img => img.id === event.id);
              return (
                <div key={event.id} className="text-center">
                  {image && (
                    <div className="relative h-96 mb-6">
                      <Image
                        src={image.imageUrl}
                        alt={event.title}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <h3 className="font-headline text-2xl text-foreground mb-2">{event.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed px-4">
                    {event.description}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 text-sm tracking-wider">
              INQUIRE NOW <RefreshCw className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

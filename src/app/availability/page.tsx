
'use client';
import { useState, useEffect, useMemo, Suspense } from 'react';
import Image from 'next/image';
import { useFirestore, useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Room } from '@/types/room';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { startOfDay } from 'date-fns';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';

function AvailabilityDisplay() {
  const firestore = useFirestore();
  const today = startOfDay(new Date());

  const roomsCollectionRef = useMemo(
    () => (firestore ? collection(firestore, 'rooms') : null),
    [firestore]
  );
  const { data: rooms, isLoading: roomsLoading } = useCollection<Room>(roomsCollectionRef);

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
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 w-full px-4 flex items-center justify-center">
            <div className="flex flex-col items-center justify-center">
                <h1 className="font-headline text-5xl md:text-7xl tracking-wider font-normal text-white/90">
                    Room Availability
                </h1>
            </div>
        </div>
      </section>

      <div className="bg-background">
        <div className="py-8">
            <BookingForm />
        </div>
      </div>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <p className="text-primary tracking-widest mb-4">CHECK OUR CALENDAR</p>
                <h2 className="font-headline text-4xl text-foreground mb-6">Live Room Availability</h2>
                <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                    Browse our accommodations below. You can select your desired dates and proceed to book if they are available.
                </p>
            </div>

            {roomsLoading && (
              <div className="text-center">
                <p>Loading room availability...</p>
              </div>
            )}
            
            {!roomsLoading && rooms && (
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {rooms.map(room => (
                        <Card key={room.id} className="flex flex-col md:flex-row overflow-hidden">
                           <div className="relative w-full md:w-1/3 min-h-[250px] md:min-h-0">
                             <Image
                                src={room.imageUrl}
                                alt={room.title}
                                fill
                                className="object-cover"
                             />
                           </div>
                           <div className="w-full md:w-2/3 flex flex-col">
                                <CardHeader>
                                    <CardTitle>{room.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-grow flex flex-col items-center justify-center">
                                    <Calendar
                                        mode="multiple"
                                        min={0}
                                        max={0}
                                        disabled={[{ before: today }]}
                                        fromMonth={today}
                                        className="p-0"
                                    />
                                </CardContent>
                                <div className="p-6 pt-0 flex justify-end items-center gap-4">
                                     <div className="text-right">
                                        <span className="font-bold text-lg text-primary">${room.pricePerNight}</span>
                                        <span className="text-sm text-muted-foreground"> / night</span>
                                    </div>
                                    <Link href={`/booking?roomId=${room.id}`} passHref>
                                        <Button 
                                            className="bg-primary text-primary-foreground rounded-sm font-semibold tracking-wider hover:bg-primary/90"
                                        >
                                           {'Book Now'}
                                        </Button>
                                    </Link>
                                </div>
                           </div>
                        </Card>
                    ))}
                 </div>
            )}
        </div>
      </section>
    </div>
  );
}

export default function AvailabilityPage() {
    return (
        <Suspense fallback={<div className="text-center p-8">Loading...</div>}>
            <AvailabilityDisplay />
        </Suspense>
    )
}

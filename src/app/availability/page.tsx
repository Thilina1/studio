
'use client';
import { useState, useEffect, useMemo, Suspense } from 'react';
import Image from 'next/image';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Room } from '@/types/room';
import type { Reservation } from '@/types/reservation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { addDays, eachDayOfInterval, startOfDay } from 'date-fns';
import { useMemoFirebase } from '@/firebase/provider';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';

function AvailabilityDisplay() {
  const firestore = useFirestore();
  const today = startOfDay(new Date());

  const roomsCollectionRef = useMemoFirebase(
    () => (firestore ? collection(firestore, 'rooms') : null),
    [firestore]
  );
  const { data: rooms, isLoading: roomsLoading } = useCollection<Room>(roomsCollectionRef);

  const reservationsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(
            collection(firestore, 'reservations'),
            where('status', '==', 'confirmed'),
            where('checkOutDate', '>=', today.toISOString().split('T')[0])
          )
        : null,
    [firestore, today]
  );
  const { data: reservations, isLoading: reservationsLoading } = useCollection<Reservation>(reservationsQuery);

  const [bookedDatesByRoom, setBookedDatesByRoom] = useState<Record<string, Date[]>>({});
  const [fullyBookedRooms, setFullyBookedRooms] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (rooms && reservations) {
      const bookedDatesMap: Record<string, Date[]> = {};
      const fullyBookedMap: Record<string, boolean> = {};

      for (const room of rooms) {
        const roomReservations = reservations.filter(res => res.roomId === room.id);
        const dailyBookings: Record<string, number> = {};

        for (const res of roomReservations) {
          // The interval should not include the check-out day itself, as a guest can check in on that day.
          const interval = eachDayOfInterval({
            start: new Date(res.checkInDate),
            end: addDays(new Date(res.checkOutDate), -1), 
          });

          for (const day of interval) {
            const dateString = day.toISOString().split('T')[0];
            dailyBookings[dateString] = (dailyBookings[dateString] || 0) + 1;
          }
        }
        
        const disabledDates = Object.keys(dailyBookings)
            // A date is disabled if the number of bookings is greater than or equal to the room count
            .filter(dateString => dailyBookings[dateString] >= room.roomCount)
            // Using noon helps avoid timezone-related date shifts
            .map(dateString => new Date(dateString + 'T12:00:00Z'));

        bookedDatesMap[room.id] = disabledDates;
        
        // Check if today is fully booked to disable the "Book Now" button
        const isFullyBookedToday = (dailyBookings[today.toISOString().split('T')[0]] || 0) >= room.roomCount;
        fullyBookedMap[room.id] = isFullyBookedToday;
      }
      setBookedDatesByRoom(bookedDatesMap);
      setFullyBookedRooms(fullyBookedMap);
    }
  }, [rooms, reservations, today]);

  const isLoading = roomsLoading || reservationsLoading;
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
                    Browse our accommodations below. Each calendar shows currently confirmed booked dates in red. You can select your desired dates and proceed to book if they are available.
                </p>
            </div>

            {isLoading && (
              <div className="text-center">
                <p>Loading room availability...</p>
              </div>
            )}
            
            {!isLoading && rooms && (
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
                                        disabled={[{ before: today }, ...(bookedDatesByRoom[room.id] || [])]}
                                        fromMonth={today}
                                        className="p-0"
                                        modifiersStyles={{
                                            disabled: { color: 'hsl(var(--destructive))' }
                                        }}
                                    />
                                    <div className="text-xs text-muted-foreground mt-2">Booked dates are marked in red.</div>
                                </CardContent>
                                <div className="p-6 pt-0 flex justify-end items-center gap-4">
                                     <div className="text-right">
                                        <span className="font-bold text-lg text-primary">${room.pricePerNight}</span>
                                        <span className="text-sm text-muted-foreground"> / night</span>
                                    </div>
                                    <Link href={`/booking?roomId=${room.id}`} passHref>
                                        <Button 
                                            className="bg-primary text-primary-foreground rounded-sm font-semibold tracking-wider hover:bg-primary/90"
                                            disabled={fullyBookedRooms[room.id]}
                                        >
                                           {fullyBookedRooms[room.id] ? 'Fully Booked' : 'Book Now'}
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

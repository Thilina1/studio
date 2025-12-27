
'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';
import { Button } from '@/components/ui/button';
import { useCollection, useFirestore } from '@/firebase';
import { useMemo } from 'react';
import { collection } from 'firebase/firestore';
import type { Room } from '@/types/room';
import type { Reservation } from '@/types/reservation';
import Link from 'next/link';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { isWithinInterval, parseISO, addDays, format, differenceInCalendarDays } from 'date-fns';
import { Badge } from '@/components/ui/badge';

function BookingsListComponent() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-estate');
  const firestore = useFirestore();
  const searchParams = useSearchParams();

  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const guests = searchParams.get('guests');

  const roomsCollectionRef = useMemo(
    () => (firestore ? collection(firestore, 'rooms') : null),
    [firestore]
  );
  const { data: rooms, isLoading: isLoadingRooms } = useCollection<Room>(roomsCollectionRef);

  const reservationsCollectionRef = useMemo(
    () => (firestore ? collection(firestore, 'reservations') : null),
    [firestore]
  );
  const { data: reservations, isLoading: isLoadingReservations } = useCollection<Reservation>(reservationsCollectionRef);

  const processedRooms = useMemo(() => {
    if (!rooms || !checkIn || !checkOut) {
      return rooms?.map(room => ({ ...room, isAvailable: false, nextAvailable: null })) || [];
    }

    if (!reservations) { // Still loading reservations
        return [];
    }

    const selectedStart = parseISO(checkIn);
    const selectedEnd = parseISO(checkOut);
    const stayDuration = differenceInCalendarDays(selectedEnd, selectedStart);

    return rooms.map(room => {
      const roomReservations = reservations
        .filter(res => res.roomId === room.id && res.status === 'confirmed')
        .map(res => ({
            start: parseISO(res.checkInDate),
            end: parseISO(res.checkOutDate)
        }))
        .sort((a, b) => a.start.getTime() - b.start.getTime());

      const isUnavailable = roomReservations.some(res => 
        selectedStart < res.end && res.start < selectedEnd
      );

      if (!isUnavailable) {
        return { ...room, isAvailable: true, nextAvailable: null };
      }

      // Logic to find next 7 available days
      let nextAvailableStart = addDays(selectedEnd, 1);
      let foundSlot = false;
      let next7Days: {start: Date, end: Date} | null = null;
      
      while(!foundSlot) {
        const potentialEnd = addDays(nextAvailableStart, 7);
        const isBlocked = roomReservations.some(res => 
             nextAvailableStart < res.end && res.start < potentialEnd
        );

        if (!isBlocked) {
            next7Days = { start: nextAvailableStart, end: potentialEnd };
            foundSlot = true;
        } else {
             // Jump to the day after the blocking reservation ends
            const blockingReservation = roomReservations.find(res => nextAvailableStart < res.end && res.start < potentialEnd);
            if (blockingReservation) {
                 nextAvailableStart = addDays(blockingReservation.end, 1);
            } else {
                 // Should not happen, but as a fallback, just increment by one day
                 nextAvailableStart = addDays(nextAvailableStart, 1);
            }
        }
        // Safety break
        if (differenceInCalendarDays(nextAvailableStart, selectedStart) > 365) break;
      }

      return { ...room, isAvailable: false, nextAvailable: next7Days };
    });
  }, [rooms, reservations, checkIn, checkOut]);

  const isLoading = isLoadingRooms || isLoadingReservations;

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
                    Available Rooms
                </h1>
            </div>
        </div>
      </section>

      <div className="bg-background">
        <div className="py-8">
            <BookingForm />
        </div>
      </div>
      
      {checkIn && checkOut && (
          <div className="py-4 bg-secondary text-center text-foreground">
              <p>Showing availability for: <strong>{checkIn}</strong> to <strong>{checkOut}</strong> for <strong>{guests}</strong> guest(s).</p>
          </div>
      )}

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
            {isLoading && <p className="text-center">Checking availability...</p>}
            {!isLoading && !processedRooms.length && (
                <div className="text-center col-span-full bg-background p-12">
                    <h3 className="font-headline text-2xl text-destructive">No Rooms Found</h3>
                    <p className="text-muted-foreground mt-4">We couldn't find any rooms to check. Please check back later.</p>
                </div>
            )}

            {processedRooms?.map((accommodation) => {
              const bookingLink = `/booking?roomId=${accommodation.id}&checkIn=${checkIn || ''}&checkOut=${checkOut || ''}&guests=${guests || 2}`;
              return (
                <div key={accommodation.id} className="bg-background overflow-hidden">
                  <div className="grid md:grid-cols-2 items-center">
                    <div className="relative h-80 md:h-full min-h-[300px]">
                      {accommodation.imageUrl ? (
                        <Image
                          src={accommodation.imageUrl}
                          alt={accommodation.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="h-full w-full bg-muted flex items-center justify-center text-muted-foreground">
                            No Image
                        </div>
                      )}
                    </div>
                    <div className="p-8 text-center">
                       <div className="mb-4">
                        {accommodation.isAvailable ? (
                          <Badge variant="default" className="bg-green-600 hover:bg-green-700">Available</Badge>
                        ) : (
                          <>
                           <Badge variant="destructive">Not Available</Badge>
                           {accommodation.nextAvailable && (
                            <p className="text-sm text-muted-foreground mt-2">
                                Next available 7-day slot: <br /> 
                                <span className="font-semibold text-primary">
                                    {format(accommodation.nextAvailable.start, 'MMM dd')} - {format(accommodation.nextAvailable.end, 'MMM dd, yyyy')}
                                </span>
                            </p>
                           )}
                          </>
                        )}
                      </div>

                      <h3 className="font-headline text-3xl text-foreground relative inline-block">
                        {accommodation.title}
                        <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-1/4 border-b-2 border-primary"></div>
                      </h3>
                      <p className="text-muted-foreground mt-8 text-sm leading-relaxed min-h-[120px] max-w-md mx-auto">
                        {accommodation.description}
                      </p>
                      <div className="flex items-center justify-center gap-4 text-sm text-foreground my-8">
                        <span>{accommodation.roomCount} Rooms</span>
                        <div className="w-px h-4 bg-border"></div>
                        <span>{accommodation.view}</span>
                      </div>
                       <div className="mb-8">
                        <span className="font-bold text-lg text-primary">${accommodation.pricePerNight}</span>
                        <span className="text-sm text-muted-foreground"> / night</span>
                      </div>
                      <div className="flex gap-2 justify-center">
                        <Button variant="link" className="text-foreground font-semibold tracking-wider hover:text-primary">
                          MORE DETAILS
                        </Button>
                        <Link href={bookingLink} passHref>
                          <Button className="bg-primary text-primary-foreground rounded-sm font-semibold tracking-wider hover:bg-primary/90" disabled={!accommodation.isAvailable}>
                            BOOK NOW
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )})}
          </div>
        </div>
      </section>
    </div>
  );
}


export default function BookingsPage() {
    return (
        <Suspense fallback={<div className="text-center p-8">Loading...</div>}>
            <BookingsListComponent />
        </Suspense>
    )
}

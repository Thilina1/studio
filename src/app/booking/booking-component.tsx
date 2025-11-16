'use client';
import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { useFirestore, useDoc, useAuth, useUser, useCollection } from '@/firebase';
import { doc, collection, addDoc, setDoc, query, where } from 'firebase/firestore';
import { differenceInCalendarDays, format, addDays, eachDayOfInterval, startOfDay } from 'date-fns';
import type { Room } from '@/types/room';
import type { Guest } from '@/types/guest';
import type { Reservation } from '@/types/reservation';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useMemoFirebase } from '@/firebase/provider';


export default function BookingPageComponent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const firestore = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  const roomId = searchParams.get('roomId');
  const today = startOfDay(new Date());

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const [checkInDate, setCheckInDate] = useState<Date | undefined>(() => {
    const cin = searchParams.get('checkIn');
    try {
        if (cin && new Date(cin) > today) return new Date(cin);
    } catch {}
    return addDays(today, 1);
  });
  const [checkOutDate, setCheckOutDate] = useState<Date | undefined>(() => {
    const cout = searchParams.get('checkOut');
    const cin = searchParams.get('checkIn');
    const cinDate = cin ? new Date(cin) : addDays(today, 1);
    try {
        if (cout && new Date(cout) > cinDate) return new Date(cout);
    } catch {}
    return addDays(cinDate, 1);
  });
  const [numGuests, setNumGuests] = useState<number>(() => {
      const guests = searchParams.get('guests');
      return guests ? parseInt(guests) : 2;
  });

  const roomRef = useMemoFirebase(() => (firestore && roomId ? doc(firestore, 'rooms', roomId) : null), [firestore, roomId]);
  const { data: room, isLoading: isRoomLoading } = useDoc<Room>(roomRef);

  const reservationsQuery = useMemoFirebase(
    () =>
      firestore && roomId
        ? query(
            collection(firestore, 'reservations'),
            where('roomId', '==', roomId),
            where('status', '==', 'confirmed'),
            where('checkOutDate', '>=', today.toISOString().split('T')[0])
          )
        : null,
    [firestore, roomId, today]
  );
  const { data: reservations, isLoading: reservationsLoading } = useCollection<Reservation>(reservationsQuery);
  
  const [bookedDates, setBookedDates] = useState<Date[]>([]);

  useEffect(() => {
    if (room && reservations) {
      const dailyBookings: Record<string, number> = {};

      for (const res of reservations) {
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
        .filter(dateString => dailyBookings[dateString] >= room.roomCount)
        .map(dateString => new Date(dateString + 'T12:00:00Z'));
      
      setBookedDates(disabledDates);
    }
  }, [room, reservations]);


  const numberOfNights = useMemo(() => {
    if (checkInDate && checkOutDate && checkOutDate > checkInDate) {
      return differenceInCalendarDays(checkOutDate, checkInDate);
    }
    return 0;
  }, [checkInDate, checkOutDate]);

  const totalCost = useMemo(() => {
    if (room && numberOfNights > 0) {
      return room.pricePerNight * numberOfNights;
    }
    return 0;
  }, [room, numberOfNights]);

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user || !firestore || !room || !checkInDate || !checkOutDate) {
        toast({ variant: 'destructive', title: 'Error', description: 'Could not submit booking. Please try again later.' });
        return;
    }

    if (numberOfNights <= 0) {
        toast({ variant: 'destructive', title: 'Invalid Dates', description: 'Check-out date must be after check-in date.' });
        return;
    }

    try {
        // Create or update guest information
        const guestRef = doc(firestore, 'guests', user.uid);
        const guestData: Guest = {
            id: user.uid,
            firstName,
            lastName,
            email,
            phoneNumber: phone,
        };
        await setDoc(guestRef, guestData, { merge: true });

        // Create reservation
        const reservationData: Omit<Reservation, 'id'> = {
            guestId: user.uid,
            roomId: room.id,
            roomTitle: room.title,
            guestName: `${firstName} ${lastName}`,
            guestEmail: email,
            checkInDate: format(checkInDate, 'yyyy-MM-dd'),
            checkOutDate: format(checkOutDate, 'yyyy-MM-dd'),
            numberOfGuests: numGuests,
            totalCost: totalCost,
            bookingDate: new Date().toISOString(),
            specialRequests: specialRequests,
            status: 'pending',
        };
        await addDoc(collection(firestore, 'reservations'), reservationData);

        toast({ title: 'Booking Request Sent!', description: 'We have received your request and will confirm shortly.' });
        router.push('/');

    } catch (error: any) {
        console.error('Booking failed:', error);
        toast({ variant: 'destructive', title: 'Booking Failed', description: error.message });
    }
  };

  const isLoading = isRoomLoading || isUserLoading || reservationsLoading;

  if (isLoading) {
    return <div className="container mx-auto p-4 text-center">Loading...</div>;
  }

  if (!room) {
    return <div className="container mx-auto p-4 text-center text-destructive">Room not found. Please select a valid room.</div>;
  }

  return (
    <div className="bg-secondary">
      <div className="container mx-auto py-20 px-4">
        <h1 className="font-headline text-4xl text-center text-foreground mb-12">Confirm Your Booking</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Room and Booking Details */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <div className="relative h-60 w-full mb-4">
                  <Image src={room.imageUrl} alt={room.title} fill className="object-cover rounded-t-lg" />
                </div>
                <CardTitle className="font-headline text-2xl">{room.title}</CardTitle>
                <CardDescription>{room.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Price per night</span>
                    <span className="font-semibold">${room.pricePerNight.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Number of nights</span>
                    <span className="font-semibold">{numberOfNights > 0 ? numberOfNights : '-'}</span>
                </div>
                 <div className="border-t my-2"></div>
                <div className="flex justify-between items-center text-lg">
                    <span className="font-bold text-foreground">Total cost</span>
                    <span className="font-bold text-primary">${totalCost.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Guest Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleBooking}>
                <Card>
                    <CardHeader>
                        <CardTitle>Guest Information</CardTitle>
                        <CardDescription>Please provide your details to complete the booking.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                         <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="check-in">Check-in Date</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button id="check-in" variant="outline" className="w-full justify-start text-left font-normal">
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {checkInDate ? format(checkInDate, 'PPP') : <span>Pick a date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar mode="single" selected={checkInDate} onSelect={setCheckInDate} disabled={[{ before: today }, ...bookedDates]} />
                                    </PopoverContent>
                                </Popover>
                             </div>
                              <div className="space-y-2">
                                <Label htmlFor="check-out">Check-out Date</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button id="check-out" variant="outline" className="w-full justify-start text-left font-normal">
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {checkOutDate ? format(checkOutDate, 'PPP') : <span>Pick a date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar mode="single" selected={checkOutDate} onSelect={(date) => {
                                            if (checkInDate && date && date <= checkInDate) {
                                                toast({ variant: 'destructive', title: 'Invalid Date', description: 'Check-out date must be after check-in date.' });
                                            } else {
                                                setCheckOutDate(date);
                                            }
                                        }} disabled={[{ before: checkInDate ? addDays(checkInDate, 1) : today }, ...bookedDates]} />
                                    </PopoverContent>
                                </Popover>
                             </div>
                         </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="first-name">First Name</Label>
                                <Input id="first-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="last-name">Last Name</Label>
                                <Input id="last-name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="special-requests">Special Requests</Label>
                            <Textarea id="special-requests" value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} placeholder="Any special requirements? Let us know." />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full" disabled={isUserLoading || !user || numberOfNights <= 0}>
                           Request to Book
                        </Button>
                    </CardFooter>
                </Card>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

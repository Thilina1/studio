'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { collection, doc, updateDoc, orderBy, query } from 'firebase/firestore';
import { useCollection, useFirestore } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import type { Reservation, ReservationStatus } from '@/types/reservation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { format } from 'date-fns';

const statusStyles = {
    pending: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/50',
    confirmed: 'bg-green-500/20 text-green-700 border-green-500/50',
    cancelled: 'bg-red-500/20 text-red-700 border-red-500/50',
}

export default function AdminBookingsPage() {
    const { toast } = useToast();
    const firestore = useFirestore();

    const reservationsCollectionRef = useMemoFirebase(
        () => (firestore ? query(collection(firestore, 'reservations'), orderBy('bookingDate', 'desc')) : null),
        [firestore]
    );
    const { data: reservations, isLoading, error } = useCollection<Reservation>(reservationsCollectionRef);

    const handleStatusChange = async (reservation: Reservation, status: ReservationStatus) => {
        if (!firestore) return;
        try {
            const reservationDocRef = doc(firestore, 'reservations', reservation.id);
            await updateDoc(reservationDocRef, { status: status });
            toast({ title: 'Booking Status Updated', description: `Booking for ${reservation.guestName} is now ${status}.` });
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.message });
        }
    };


  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Manage Bookings</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Booking Requests</CardTitle>
          <CardDescription>A list of all booking requests made by guests.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Guest</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead>Total Cost</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center">Loading...</TableCell>
                  </TableRow>
                )}
                {error && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-destructive">Error: {error.message}</TableCell>
                  </TableRow>
                )}
                {!isLoading && reservations?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center">No bookings found.</TableCell>
                  </TableRow>
                )}
                {reservations?.map((reservation) => (
                  <TableRow key={reservation.id}>
                    <TableCell>
                        <div className="font-medium">{reservation.guestName}</div>
                        <div className="text-sm text-muted-foreground">{reservation.guestEmail}</div>
                    </TableCell>
                    <TableCell className="font-medium">{reservation.roomTitle}</TableCell>
                    <TableCell>
                        {format(new Date(reservation.checkInDate), 'MMM dd, yyyy')} - {format(new Date(reservation.checkOutDate), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>${reservation.totalCost.toFixed(2)}</TableCell>
                    <TableCell>
                        <Badge variant="outline" className={statusStyles[reservation.status]}>
                           {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                       <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Actions</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => handleStatusChange(reservation, 'confirmed')} disabled={reservation.status === 'confirmed'}>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Confirm
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(reservation, 'pending')} disabled={reservation.status === 'pending'}>
                                    <Clock className="mr-2 h-4 w-4" />
                                    Mark as Pending
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(reservation, 'cancelled')} disabled={reservation.status === 'cancelled'} className="text-destructive">
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Cancel
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                       </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
    
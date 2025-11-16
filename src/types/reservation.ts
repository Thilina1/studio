export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Reservation {
  id: string;
  guestId: string;
  roomId: string;
  roomTitle: string;
  guestName: string;
  guestEmail: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  totalCost: number;
  bookingDate: string;
  status: ReservationStatus;
  specialRequests?: string;
}

    
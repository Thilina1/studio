
export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Reservation {
  id: string;
  guestId: string;
  roomId: string;
  roomTitle: string;
  guestName: string;
  guestEmail: string;
  checkInDate: string; // yyyy-MM-dd
  checkOutDate: string; // yyyy-MM-dd
  numberOfGuests: number;
  totalCost: number;
  bookingDate: string; // ISO 8601
  status: ReservationStatus;
  specialRequests?: string;
}

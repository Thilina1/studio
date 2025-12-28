import { Timestamp } from "firebase/firestore";

export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'Booked';

export interface Reservation {
  id: string;
  guestId: string;
  roomId: string;
  roomTitle: string;
  guestName: string;
  guestEmail: string;
  guestNic: string;
  guestPhone: string;
  checkInDate: Timestamp; 
  checkOutDate: Timestamp;
  adults: number;
  children: number;
  totalPrice: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  status: ReservationStatus;
  specialRequests?: string;
}

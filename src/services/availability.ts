
import { initializeFirebase } from '@/firebase/server-init';
import { collection, getDocs, query, where, doc, getDoc } from 'firebase/firestore';
import { eachDayOfInterval, isWithinInterval } from 'date-fns';
import type { Reservation } from '@/types/reservation';
import type { Room } from '@/types/room';

// This function can run on the server and needs its own Firebase instance.
const { firestore } = initializeFirebase();

/**
 * Checks the availability of a specific room type for a given date range.
 * @param roomId - The ID of the room type.
 * @param startDate - The start of the date range.
 * @param endDate - The end of the date range.
 * @returns The minimum number of available rooms during the specified period.
 */
export async function checkAvailability(roomId: string, startDate: Date, endDate: Date): Promise<number> {
  // 1. Get the total number of rooms for the given type.
  const roomRef = doc(firestore, 'rooms', roomId);
  const roomSnap = await getDoc(roomRef);

  if (!roomSnap.exists()) {
    throw new Error(`Room with ID ${roomId} not found.`);
  }
  const roomData = roomSnap.data() as Room;
  const totalRoomsOfType = roomData.roomCount;

  // 2. Find all confirmed reservations for this room that overlap with the desired date range.
  const reservationsRef = collection(firestore, 'reservations');
  const q = query(
    reservationsRef,
    where('roomId', '==', roomId),
    where('status', '==', 'confirmed'),
    // Broad phase filter: get reservations that start before the desired end date
    where('checkInDate', '<', endDate.toISOString().split('T')[0]) 
  );

  const querySnapshot = await getDocs(q);
  const confirmedReservations = querySnapshot.docs.map(doc => doc.data() as Reservation);

  // 3. For each day in the user's desired range, count how many rooms are booked.
  const dailyBookedCounts: Record<string, number> = {};
  const requestedInterval = { start: startDate, end: endDate };

  // Initialize counts for each day in the requested interval
  // We go up to but not including the checkout date.
  const intervalDays = eachDayOfInterval({start: startDate, end: new Date(endDate.getTime() - 1) });
  intervalDays.forEach(day => {
    // We only care about the date part, so we format it.
    dailyBookedCounts[day.toISOString().split('T')[0]] = 0;
  });

  // Check each confirmed reservation for overlap
  for (const reservation of confirmedReservations) {
    const reservationStartDate = new Date(reservation.checkInDate);
    // Check-out day is not included in the booking.
    const reservationEndDate = new Date(reservation.checkOutDate);

    // Iterate through each day of the confirmed reservation
    const bookingDays = eachDayOfInterval({ start: reservationStartDate, end: new Date(reservationEndDate.getTime() - 1) });
    
    bookingDays.forEach(dayOfBooking => {
      // If this day is within the user's requested range, increment the booked count for that day.
      const dayKey = dayOfBooking.toISOString().split('T')[0];
      if (dailyBookedCounts.hasOwnProperty(dayKey)) {
        dailyBookedCounts[dayKey]++;
      }
    });
  }

  // 4. Find the day with the highest number of bookings (the bottleneck).
  let maxBookedOnAnyDay = 0;
  for (const day in dailyBookedCounts) {
    if (dailyBookedCounts[day] > maxBookedOnAnyDay) {
      maxBookedOnAnyDay = dailyBookedCounts[day];
    }
  }

  // 5. The number of available rooms is the total count minus the max booked on any single day.
  const availableRooms = totalRoomsOfType - maxBookedOnAnyDay;
  
  return availableRooms > 0 ? availableRooms : 0;
}

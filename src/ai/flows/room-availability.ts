
'use server';
/**
 * @fileOverview A Genkit flow for checking room availability.
 *
 * This flow determines the number of available rooms for a specific room type
 * within a given date range by checking against confirmed reservations.
 *
 * @exported
 * - `getRoomAvailability` - A function that checks room availability.
 * - `RoomAvailabilityInput` - The input type for the getRoomAvailability function.
 * - `RoomAvailabilityOutput` - The return type for the getRoomAvailability function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { checkAvailability } from '@/services/availability';

const RoomAvailabilityInputSchema = z.object({
  roomId: z.string().describe('The ID of the room type to check.'),
  startDate: z.string().describe('The start date of the booking period (YYYY-MM-DD).'),
  endDate: z.string().describe('The end date of the booking period (YYYY-MM-DD).'),
});
export type RoomAvailabilityInput = z.infer<typeof RoomAvailabilityInputSchema>;

const RoomAvailabilityOutputSchema = z.object({
  availableCount: z.number().describe('The number of available rooms of the specified type for the entire date range.'),
});
export type RoomAvailabilityOutput = z.infer<typeof RoomAvailabilityOutputSchema>;

// This is the exported function that clients will call.
export async function getRoomAvailability(input: RoomAvailabilityInput): Promise<RoomAvailabilityOutput> {
  return roomAvailabilityFlow(input);
}

const roomAvailabilityFlow = ai.defineFlow(
  {
    name: 'roomAvailabilityFlow',
    inputSchema: RoomAvailabilityInputSchema,
    outputSchema: RoomAvailabilityOutputSchema,
  },
  async (input) => {
    
    // The core logic is in a separate service file for better organization
    const availableCount = await checkAvailability(input.roomId, new Date(input.startDate), new Date(input.endDate));

    return {
      availableCount,
    };
  }
);

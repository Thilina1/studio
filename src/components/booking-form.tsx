'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Calendar as CalendarIcon, User } from 'lucide-react';

export function BookingForm() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-background/80 backdrop-blur-sm p-4">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-0.5">
          <div className="bg-white p-3 col-span-1">
            <label className="text-xs text-gray-500 block">Nationality</label>
            <Select defaultValue="non-resident">
              <SelectTrigger className="border-0 p-0 h-auto text-base focus:ring-0 text-black">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="non-resident">Non-resident</SelectItem>
                <SelectItem value="resident">Resident</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="bg-white p-3 col-span-1 flex items-center justify-between gap-2">
            <div>
              <label className="text-xs text-gray-500 block">Check-in</label>
              <Input
                type="text"
                defaultValue="01/11/2025"
                className="border-0 p-0 h-auto text-base focus-visible:ring-0 text-black"
              />
            </div>
            <CalendarIcon className="h-6 w-6 text-gray-400" />
          </div>

          <div className="bg-white p-3 col-span-1 flex items-center justify-between gap-2">
             <div>
                <label className="text-xs text-gray-500 block">Check-out</label>
                <Input
                type="text"
                defaultValue="02/11/2025"
                className="border-0 p-0 h-auto text-base focus-visible:ring-0 text-black"
                />
            </div>
            <CalendarIcon className="h-6 w-6 text-gray-400" />
          </div>

          <div className="bg-white p-3 col-span-1 flex items-center justify-between gap-2">
            <div>
                <label className="text-xs text-gray-500 block">Guests</label>
                <Input
                    type="text"
                    defaultValue="2 adults, 0 children"
                    className="border-0 p-0 h-auto text-base focus-visible:ring-0 w-32 text-black"
                />
            </div>
            <User className="h-6 w-6 text-gray-400" />
          </div>
          <div className="bg-black/50 p-3 col-span-1 flex items-center justify-center">
            <button className="text-white text-sm">I have a promotional code</button>
          </div>
          <Button className="bg-primary text-primary-foreground rounded-none text-base font-semibold tracking-wider h-full col-span-1 hover:bg-primary/90">
            FIND ROOM
          </Button>
        </div>
      </div>
    </div>
  );
}

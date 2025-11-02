'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon, User, Plus, Minus } from 'lucide-react';
import { format } from 'date-fns';
import { DateRange } from 'react-day-picker';

export function BookingForm() {
    const [date, setDate] = useState<DateRange | undefined>({
        from: new Date(2025, 10, 1),
        to: new Date(2025, 10, 2),
    });
    const [guests, setGuests] = useState({ adults: 2, children: 0 });
    const [isGuestsPopoverOpen, setIsGuestsPopoverOpen] = useState(false);


  const handleGuestChange = (type: 'adults' | 'children', operation: 'increment' | 'decrement') => {
    setGuests(prev => {
        const currentValue = prev[type];
        if (operation === 'increment') {
            return {...prev, [type]: currentValue + 1};
        }
        if (operation === 'decrement' && currentValue > (type === 'adults' ? 1 : 0)) {
            return {...prev, [type]: currentValue - 1};
        }
        return prev;
    });
  };

  const totalGuests = guests.adults + guests.children;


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

          <div className="bg-white p-3 col-span-2 md:col-span-1 flex items-center justify-between gap-2">
             <Popover>
              <PopoverTrigger asChild>
                <button className="w-full flex items-center justify-between text-left">
                     <div>
                        <label className="text-xs text-gray-500 block">Check-in</label>
                        <span className="text-base text-black">{date?.from ? format(date.from, 'dd/MM/yyyy') : 'Select date'}</span>
                     </div>
                     <CalendarIcon className="h-6 w-6 text-gray-400" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="bg-white p-3 col-span-2 md:col-span-1 flex items-center justify-between gap-2">
             <Popover>
              <PopoverTrigger asChild>
                 <button className="w-full flex items-center justify-between text-left">
                     <div>
                        <label className="text-xs text-gray-500 block">Check-out</label>
                        <span className="text-base text-black">{date?.to ? format(date.to, 'dd/MM/yyyy') : 'Select date'}</span>
                     </div>
                     <CalendarIcon className="h-6 w-6 text-gray-400" />
                 </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="bg-white p-3 col-span-2 md:col-span-1 flex items-center justify-between gap-2">
            <Popover open={isGuestsPopoverOpen} onOpenChange={setIsGuestsPopoverOpen}>
                <PopoverTrigger asChild>
                    <button className="w-full flex items-center justify-between text-left">
                        <div>
                            <label className="text-xs text-gray-500 block">Guests</label>
                            <span className="text-base text-black truncate w-32">{guests.adults} adults, {guests.children} children</span>
                        </div>
                        <User className="h-6 w-6 text-gray-400" />
                    </button>
                </PopoverTrigger>
                <PopoverContent className="w-64 p-4">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <label className="text-sm">Adults</label>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleGuestChange('adults', 'decrement')}>
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-6 text-center">{guests.adults}</span>
                                <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleGuestChange('adults', 'increment')}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <label className="text-sm">Children</label>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleGuestChange('children', 'decrement')}>
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-6 text-center">{guests.children}</span>
                                <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleGuestChange('children', 'increment')}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                         <Button className="w-full" onClick={() => setIsGuestsPopoverOpen(false)}>Done</Button>
                    </div>
                </PopoverContent>
            </Popover>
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

'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-lobby');

  return (
    <div className="flex flex-col">
      <section className="relative h-screen min-h-[700px] w-full">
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
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 w-full px-4">
            <div className="flex flex-col items-center justify-center">
                <h1 className="font-headline text-6xl md:text-8xl tracking-wider font-normal">
                    W15 HANTHANA ESTATE
                </h1>
                <p className="mt-2 text-xl md:text-2xl">
                    Elegance amidst the hills
                </p>
            </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
            <BookingForm />
        </div>

        <div className="absolute top-40 left-8 z-20 space-y-4">
          <div className="w-24 h-24 bg-red-700 rounded-full flex flex-col items-center justify-center text-white p-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8"><path d="M12 2c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 6h2v5h-2zm0 7h2v2h-2z" /></svg>
            <span className="font-bold text-sm">MICHELIN</span>
            <span className="text-xs">2025</span>
          </div>
          <div className="w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center text-black p-2">
            <span className="font-bold text-sm text-center leading-tight">WINNER</span>
            <span className="font-bold text-2xl text-red-700">SATA</span>
            <span className="text-xs">2025</span>
          </div>
        </div>

      </section>
    </div>
  );
}

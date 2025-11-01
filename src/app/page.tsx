'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';
import { Button } from '@/components/ui/button';
import { ArrowRight, Gift, Handshake, Map, Tag } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-estate');
  const aboutImage = PlaceHolderImages.find((p) => p.id === 'about-us-image');
  const accommodationImages = PlaceHolderImages.filter(p => p.id.startsWith('accommodation-'));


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
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 w-full px-4">
            <div className="flex flex-col items-center justify-center">
                <h1 className="font-headline text-6xl md:text-8xl tracking-wider font-normal text-white/90">
                     Victoria Regent
                </h1>
                <p className="mt-2 text-xl md:text-2xl text-white/80">
                    Elegance amidst the hills
                </p>
            </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
            <BookingForm />
        </div>

        <div className="absolute top-48 left-8 z-20 space-y-4">
          <div className="w-24 h-24 bg-red-700 rounded-full flex flex-col items-center justify-center text-white p-2 text-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
                <path d="m12 5 1.5 2.5 3 1.5-3 1.5L12 13l-1.5-2.5-3-1.5 3-1.5L12 5Z"/>
                <path d="m5 2 1.5 2.5 3 1.5-3 1.5L5 8.5 3.5 6l-3-1.5 3-1.5L5 2Z"/>
                <path d="m19 16 1.5 2.5 3 1.5-3 1.5L19 24l-1.5-2.5-3-1.5 3-1.5L19 16Z"/>
             </svg>
            <span className="font-bold text-sm leading-tight mt-1">MICHELIN</span>
            <span className="text-xs">2025</span>
          </div>
          <div className="w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center text-black p-2 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L12 2C6.47715 2 2 6.47715 2 12L2 12C2 17.5228 6.47715 22 12 22L12 22C17.5228 22 22 17.5228 22 12L22 12C22 6.47715 17.5228 2 12 2Z" /><path d="M15 9.5C15 8.11929 13.6569 7 12 7C10.3431 7 9 8.11929 9 9.5" /><path d="M9 13.5C9 12.1193 10.3431 11 12 11C13.6569 11 15 12.1193 15 13.5" /><path d="M9.34998 17.5C10.2647 18.0645 11.1116 18.3364 12 18.3364C12.8884 18.3364 13.7353 18.0645 14.65 17.5" /><path d="M17.41 15.5C17.7923 14.9351 18 14.2858 18 13.5C18 12.1331 17.3073 11.0264 16.42 10.34" /><path d="M7.58002 10.34C6.69272 11.0264 6 12.1331 6 13.5C6 14.2858 6.20769 14.9351 6.59002 15.5" /></svg>
            <span className="font-bold text-sm text-center leading-tight">WINNER</span>
            <span className="font-bold text-2xl text-red-700">SATA</span>
            <span className="text-xs">2025</span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary tracking-widest mb-2">YOUR ADVENTURE BEGINS HERE</p>
          <h2 className="font-headline text-4xl text-foreground mb-12">Enjoy Exclusive Benefits</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="border border-primary rounded-full p-4 mb-4">
                <Tag className="h-8 w-8 text-primary" />
              </div>
              <p className="font-semibold text-foreground">Best Rates Guaranteed</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="border border-primary rounded-full p-4 mb-4">
                <Gift className="h-8 w-8 text-primary" />
              </div>
              <p className="font-semibold text-foreground">Exclusive Eco-Friendly Experiences</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="border border-primary rounded-full p-4 mb-4">
                <Map className="h-8 w-8 text-primary" />
              </div>
              <p className="font-semibold text-foreground">Cultural And Historical Excursions</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="border border-primary rounded-full p-4 mb-4">
                <Handshake className="h-8 w-8 text-primary" />
              </div>
              <p className="font-semibold text-foreground">Personalized Service And Offers</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <p className="text-primary tracking-widest mb-2">HERITANCE KANDALAMA</p>
              <h2 className="font-headline text-4xl text-foreground mb-6">A Bawa Masterpiece in the Heart of the Cultural Triangle</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Designed by renowned architect Geoffrey Bawa, Heritance Kandalama is set in 211 acres of protected forest, in Sri Lanka's cultural triangle, UNESCO Sigiriya as your backdrop. Completed in 1994, this iconic hotel blends modernist design principles with a deep reverence for local heritage and environmental sustainability. From immersive cultural experiences to destination weddings and authentic Sri Lankan dining Heritance Kandalama is your gateway to a world of tranquility and new discoveries.
              </p>
              <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white">
                FACT SHEET
              </Button>
            </div>
            {aboutImage && (
              <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl text-primary">Our Accommodations</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              Each of our rooms and suites is designed to provide the utmost comfort and luxury, with stunning views of the surrounding landscape.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {accommodationImages.map((image) => (
              <div key={image.id} className="group overflow-hidden rounded-lg shadow-lg bg-card">
                <div className="relative h-64">
                    <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                    />
                </div>
                <div className="p-6">
                  <h3 className="font-headline text-2xl text-card-foreground">{image.description.split(' in a ')[0]}</h3>
                  <p className="text-muted-foreground mt-2">Spacious room with a king-sized bed, private balcony, and mountain views.</p>
                  <Button variant="link" className="p-0 mt-4 text-primary h-auto">
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

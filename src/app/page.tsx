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
                <h1 className="font-headline text-5xl md:text-8xl tracking-wider font-normal text-white/90">
                     victoria Retreat 
                </h1>
                <p className="mt-2 text-lg md:text-2xl text-white/80">
                    Elegance amidst the hills
                </p>
            </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4 md:px-4">
            <BookingForm />
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="px-4 text-sm tracking-widest text-muted-foreground">TEA ESTATE BUNGALOW</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          <h2 className="font-headline text-5xl text-foreground mb-6">Ayubowan to victoria Retreat </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4">
            <p>
              Step into the distinguished world of victoria Retreat , a boutique hotel in Kandy where colonial elegance lingers in the highland air. This restored tea estate bungalow in the Hanthana region offers modern travellers a retreat infused with charm and timeless ease. Guests can enjoy the comforts complete with personal touches and serene private spaces. Surrounded by hills and forests, the estate provides scenic views and landscapes that captivate at every glance, making it one of the most scenic places to be. Each room and veranda is thoughtfully appointed, reflecting luxury in the hills, where heritage details meet contemporary indulgence.
            </p>
            <p>
              Allow the hills to set the rhythm of your stay, and discover a residence where every corner tells a story of gracious living. Plan your escape and experience heritage, hospitality and highland splendour in one unforgettable stay.
            </p>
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

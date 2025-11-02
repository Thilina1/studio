
'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingForm } from '@/components/booking-form';
import { Button } from '@/components/ui/button';
import { Utensils, BedDouble, Plane, MountainSnow, Gift, Handshake, Map, Tag, Bed, Building2, RefreshCw, Star, ArrowRight, MapPin } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';


const accommodationDetails = [
  {
    id: "accommodation-1",
    title: "Luxury Panoramic",
    description: "Perched in the Dambulla Wing, Luxury Panoramic Rooms showcase breathtaking views of Kandalama Lake, Dambulla Rock, and lush jungles.",
    rooms: "03 Rooms",
    view: "Lake View"
  },
  {
    id: "accommodation-2",
    title: "Luxury",
    description: "Located in the Sigiriya Wing, our Luxury Rooms blend teak wood interiors and contemporary comforts with views of lush jungles, the Kandalama Lake and iconic Sigiriya Rock.",
    rooms: "30 Rooms",
    view: "Garden View"
  },
  {
    id: "accommodation-3",
    title: "Royal Suite",
    description: "Expansive panoramic views of the lake, jungle and Sigiriya Rock, elegant living spaces and opulent bathrooms featuring 12-jet Jacuzzis.",
    rooms: "01 Room",
    view: "Lake And Mountain View"
  }
];

const experienceDetails = [
  {
    id: 'experience-atv',
    title: 'ATV Rides',
    description: 'Unleash your adventurous self across whole of our estate. Drive alongside paddy fields, mud and water to enjoy one of a kind ride.'
  },
  {
    id: 'experience-shooting',
    title: 'Target Shooting',
    description: 'It is a great test of skill and accuracy. Challenge your buddies to win a mini competition among each other.'
  },
  {
    id: 'experience-hike',
    title: 'Pahangala Hike',
    description: 'The trek heads though the forests to a scenic mountain top where you will love the views. Our guide will accompany you on this adventure.'
  }
];

const testimonials = [
  {
    id: 'testimonial-1',
    name: 'John Doe',
    location: 'New York, USA',
    quote: 'An unforgettable stay! The colonial charm, combined with modern luxury, made our trip to Kandy truly special. The views are breathtaking, and the service is impeccable. We felt like royalty.'
  },
  {
    id: 'testimonial-2',
    name: 'Emily Williams',
    location: 'London, UK',
    quote: 'Victoria Retreat is a gem. The serene environment and the beautifully restored bungalow provided the perfect escape. The staff went above and beyond to make our stay comfortable. Highly recommended!'
  },
  {
    id: 'testimonial-3',
    name: 'David Chen',
    location: 'Sydney, Australia',
    quote: 'From the moment we arrived, we were captivated by the elegance and tranquility of this place. The personalized experiences and the attention to detail are what set this hotel apart. A must-visit in Sri Lanka.'
  }
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-estate');
  const aboutImage = PlaceHolderImages.find((p) => p.id === 'about-us-image');
  const accommodationImages = PlaceHolderImages.filter(p => p.id.startsWith('accommodation-'));
  const experienceImages = PlaceHolderImages.filter(p => p.id.startsWith('experience-'));
  const testimonialImages = PlaceHolderImages.filter(p => p.id.startsWith('testimonial-'));
  const diningImage = PlaceHolderImages.find(p => p.id === 'dining-wine');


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
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 w-full px-4 flex items-center justify-center">
            <div className="flex flex-col items-center justify-center">
                <h1 className="font-headline text-5xl md:text-8xl tracking-wider font-normal text-white/90">
                     victoria Retreat 
                </h1>
                <p className="mt-2 text-lg md:text-2xl text-white/80">
                    Elegance amidst the hills
                </p>

                <div className="mt-8 flex flex-wrap justify-center items-center gap-4 md:gap-8">
                    <div className="flex items-center gap-2">
                        <Utensils className="h-6 w-6 text-white" />
                        <span className="text-white font-light text-sm">Fine Dining</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <BedDouble className="h-6 w-6 text-white" />
                        <span className="text-white font-light text-sm">Luxury Rooms</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Plane className="h-6 w-6 text-white" />
                        <span className="text-white font-light text-sm">Airport Transfers</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MountainSnow className="h-6 w-6 text-white" />
                        <span className="text-white font-light text-sm">Excursions</span>
                    </div>
                </div>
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
            <span className="px-4 text-sm tracking-widest text-muted-foreground">VICTORIA RETREAT</span>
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
           <div className="mt-8">
            <Link href="https://www.google.com/maps/search/?api=1&query=Kandy" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white">
                <MapPin className="mr-2 h-4 w-4" />
                Location on Map
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-16 text-center">
                <div className="flex flex-col items-center justify-center">
                    <div className="flex items-end">
                        <span className="font-headline text-6xl text-primary tracking-tighter">15</span>
                        <span className="font-headline text-2xl text-primary ml-1 mb-1">Mins</span>
                    </div>
                    <p className="tracking-[0.2em] text-xs text-muted-foreground mt-1">TO KANDY CITY</p>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <div className="flex items-end">
                        <span className="font-headline text-6xl text-primary tracking-tighter">2</span>
                        <span className="font-headline text-2xl text-primary ml-1 mb-1">Hrs</span>
                    </div>
                    <p className="tracking-[0.2em] text-xs text-muted-foreground mt-1">TO KNUCKLES</p>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <div className="flex items-end">
                        <span className="font-headline text-6xl text-primary tracking-tighter">3</span>
                        <span className="font-headline text-2xl text-primary ml-1 mb-1">Hrs</span>
                    </div>
                    <p className="tracking-[0.2em] text-xs text-muted-foreground mt-1">TO COLOMBO</p>
                </div>
            </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <p className="text-primary tracking-widest mb-2">VICTORIA RETREAT</p>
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
      
       <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-primary tracking-widest mb-4">ACCOMMODATION</p>
          <h2 className="font-headline text-4xl text-foreground mb-6">Tropical Tranquility and Contemporary Elegance</h2>
          <p className="text-muted-foreground leading-relaxed mb-12 max-w-3xl mx-auto">
            Experience Bawa's tropical modernist design with breathtaking lake views and lush jungle canopies just minutes from iconic cultural landmarks like the Dambulla Cave Temples and Sigiriya Rock Fortress. Relaxing serene rooms and suites which blend nature, exclusivity and contemporary comforts.
          </p>
          <div className="flex justify-center items-center gap-8">
            <div className="flex items-center gap-3">
              <Bed className="h-8 w-8 text-primary" />
              <span className="text-foreground font-semibold">137 Rooms</span>
            </div>
            <div className="flex items-center gap-3">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="text-foreground font-semibold">15 Suites</span>
            </div>
          </div>
        </div>
      </section>

       <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent>
              {accommodationDetails.map((accommodation) => {
                const image = accommodationImages.find(img => img.id === accommodation.id);
                return (
                  <CarouselItem key={accommodation.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <div className="bg-background">
                        {image && (
                           <div className="relative h-80">
                             <Image
                               src={image.imageUrl}
                               alt={accommodation.title}
                               fill
                               className="object-cover"
                               data-ai-hint={image.imageHint}
                             />
                           </div>
                        )}
                        <div className="p-8 text-center">
                          <h3 className="font-headline text-3xl text-foreground relative inline-block">
                            {accommodation.title}
                            <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-1/4 border-b-2 border-primary"></div>
                          </h3>
                          <p className="text-muted-foreground mt-8 text-sm leading-relaxed min-h-[120px]">
                            {accommodation.description}
                          </p>
                          <div className="flex items-center justify-center gap-4 text-sm text-foreground my-8">
                            <span>{accommodation.rooms}</span>
                            <div className="w-px h-4 bg-border"></div>
                            <span>{accommodation.view}</span>
                          </div>
                          <div className="flex gap-2 justify-center">
                            <Button variant="link" className="text-foreground font-semibold tracking-wider hover:text-primary">
                              MORE DETAILS
                            </Button>
                            <Button className="bg-primary text-primary-foreground rounded-sm font-semibold tracking-wider hover:bg-primary/90">
                              BOOK NOW
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4">
                <CarouselPrevious className="static -translate-y-0 rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground" />
                <CarouselNext className="static -translate-y-0 rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground" />
            </div>
          </Carousel>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center border p-4">
            <div className="p-8 text-center">
              <p className="text-sm tracking-[0.2em] text-muted-foreground">UNFORGETTABLE</p>
              <h2 className="font-headline text-4xl text-foreground mt-2">WINE &amp; DINE</h2>
              <div className="flex justify-center my-4">
                <div className="w-24 h-px bg-primary relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rotate-45"></div>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto mb-8">
                Enjoy our exquisite range of dishes ranging from Italian, Western, Sri Lankan specialities. Drinks that refresh your mind and soul specially tailor made for you.
              </p>
              <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white">
                FIND OUT MORE <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            {diningImage && (
              <div className="relative h-96 min-h-[300px]">
                <Image
                  src={diningImage.imageUrl}
                  alt={diningImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={diningImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.2em] text-muted-foreground">UNFORGETTABLE</p>
            <h2 className="font-headline text-4xl text-foreground mt-2">EXPERIENCES</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {experienceDetails.map((experience) => {
              const image = experienceImages.find(img => img.id === experience.id);
              return (
                <div key={experience.id} className="text-center">
                  {image && (
                    <div className="relative h-96 mb-6">
                      <Image
                        src={image.imageUrl}
                        alt={experience.title}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <h3 className="font-headline text-2xl text-foreground mb-2">{experience.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed px-4">
                    {experience.description}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 text-sm tracking-wider">
              VIEW ALL EXPERIENCES <RefreshCw className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.2em] text-primary">TESTIMONIALS</p>
            <h2 className="font-headline text-4xl text-foreground mt-2">What Our Guests Say</h2>
          </div>
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => {
                const image = testimonialImages.find(img => img.id === testimonial.id);
                return (
                  <CarouselItem key={testimonial.id}>
                    <div className="p-1">
                      <div className="bg-secondary/50 p-8 md:p-12 text-center flex flex-col md:flex-row items-center gap-8">
                        {image && (
                          <div className="relative h-32 w-32 md:h-48 md:w-48 rounded-full overflow-hidden shrink-0">
                            <Image
                              src={image.imageUrl}
                              alt={testimonial.name}
                              fill
                              className="object-cover"
                              data-ai-hint={image.imageHint}
                            />
                          </div>
                        )}
                        <div className="text-left">
                          <div className="flex mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                              ))}
                          </div>
                          <p className="text-muted-foreground italic leading-relaxed mb-4">
                            "{testimonial.quote}"
                          </p>
                          <h3 className="font-bold text-foreground text-lg">{testimonial.name}</h3>
                          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground hidden md:flex" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground hidden md:flex" />
          </Carousel>
        </div>
      </section>

    </div>
  );

    

    

    

    

    
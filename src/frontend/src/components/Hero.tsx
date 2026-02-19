import { Package, TruckIcon, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const handleBookNowClick = () => {
    const bookingSection = document.getElementById('booking-form');
    bookingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTrackClick = () => {
    window.open('https://wa.me/918530661581?text=Hi, I would like to track my shipment', '_blank');
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/918530661581', '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Package className="h-4 w-4" />
                Trusted by 50+ Businesses
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Fast & Reliable{' '}
              <span className="text-primary">Courier Services</span> Across India
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              Supporting small and medium businesses with transparent tracking, easy booking, and strong courier partner support. Your trusted logistics partner in Pune.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={handleBookNowClick} className="shadow-lg">
                <Package className="mr-2 h-5 w-5" />
                Book Courier Now
              </Button>
              <Button size="lg" variant="outline" onClick={handleTrackClick}>
                <MapPin className="mr-2 h-5 w-5" />
                Track Shipment
              </Button>
              <Button size="lg" variant="outline" onClick={handleWhatsAppClick}>
                <Phone className="mr-2 h-5 w-5" />
                WhatsApp Us
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t">
              <div>
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">PAN</div>
                <div className="text-sm text-muted-foreground">India Coverage</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl rotate-6"></div>
              <div className="absolute inset-0 bg-gradient-to-tl from-primary/10 to-accent/10 rounded-3xl -rotate-6"></div>
              <div className="relative bg-card rounded-3xl p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                      <TruckIcon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold">Fast Pickup</div>
                      <div className="text-sm text-muted-foreground">Same day collection</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-accent/5 rounded-xl">
                    <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold">Live Tracking</div>
                      <div className="text-sm text-muted-foreground">Real-time updates</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                      <Package className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold">Safe Delivery</div>
                      <div className="text-sm text-muted-foreground">Secure handling</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

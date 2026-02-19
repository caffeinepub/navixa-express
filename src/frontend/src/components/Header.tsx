import { Package, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/918530661581', '_blank');
  };

  const handleBookNowClick = () => {
    const bookingSection = document.getElementById('booking-form');
    bookingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Package className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">Navixa Express</h1>
              <p className="text-xs text-muted-foreground">Courier & Logistics</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </a>
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </a>
            <a href="#payment" className="text-sm font-medium hover:text-primary transition-colors">
              Payment
            </a>
            <a href="#booking-form" className="text-sm font-medium hover:text-primary transition-colors">
              Book Now
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleWhatsAppClick} className="hidden sm:flex">
              <Phone className="h-4 w-4 mr-2" />
              Contact
            </Button>
            <Button size="sm" onClick={handleBookNowClick}>
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

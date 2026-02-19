import { Package, Phone, Mail, MapPin } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'navixa-express'
  );

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Navixa Express</h3>
                <p className="text-sm text-primary-foreground/80">Courier & Logistics</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Your trusted partner for fast and reliable courier services across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#payment" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Payment
                </a>
              </li>
              <li>
                <a href="#booking-form" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-primary-foreground/80">Phone</div>
                  <a href="tel:9518715580" className="hover:underline">9518715580</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <SiWhatsapp className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-primary-foreground/80">WhatsApp</div>
                  <a href="https://wa.me/918530661581" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    8530661581
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-primary-foreground/80">Email</div>
                  <a href="mailto:navixaexpress@gmail.com" className="hover:underline">
                    navixaexpress@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-semibold mb-4">Our Location</h4>
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <div className="text-primary-foreground/80">
                Dehu, Pune,<br />
                Maharashtra – 412109
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm">
          <p className="text-primary-foreground/80">
            © {currentYear} Navixa Express. All rights reserved.
          </p>
          <p className="mt-2 flex items-center justify-center gap-1 text-primary-foreground/80">
            Built with <Heart className="h-4 w-4 text-red-400 fill-red-400" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Package, MapPin, FileText, Search, RotateCcw, Map, Headphones } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function Services() {
  const services = [
    {
      icon: Package,
      title: 'Courier Booking for Small Businesses',
      description: 'Easy and quick courier booking tailored for small and medium enterprises',
    },
    {
      icon: MapPin,
      title: 'PAN India Delivery Support',
      description: 'Comprehensive delivery coverage across all states and major cities in India',
    },
    {
      icon: FileText,
      title: 'AWB Generation',
      description: 'Instant Air Waybill generation for seamless shipment processing',
    },
    {
      icon: Search,
      title: 'Shipment Tracking Support',
      description: 'Real-time tracking updates to monitor your shipments at every stage',
    },
    {
      icon: RotateCcw,
      title: 'RTO / COD Return Assistance',
      description: 'Efficient handling of Return to Origin and Cash on Delivery returns',
    },
    {
      icon: Map,
      title: 'Courier Partner Availability by Pincode',
      description: 'Check courier partner availability for any pincode across India',
    },
    {
      icon: Headphones,
      title: 'Manual & Assisted Logistics Support',
      description: 'Dedicated support team to assist with all your logistics queries',
    },
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive courier and logistics solutions designed to support your business growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

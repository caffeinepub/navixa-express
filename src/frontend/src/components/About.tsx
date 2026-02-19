import { Building2, Users, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Navixa Express</h2>
          <p className="text-lg text-muted-foreground">
            A growing courier and logistics service provider supporting small and medium businesses across India. 
            We have successfully helped more than 50+ small businesses with reliable courier solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Established Service</h3>
                  <p className="text-sm text-muted-foreground">
                    Based in Dehu, Pune, serving businesses across Maharashtra and India
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">50+ Happy Customers</h3>
                  <p className="text-sm text-muted-foreground">
                    Trusted by small and medium businesses for their logistics needs
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Quality Focus</h3>
                  <p className="text-sm text-muted-foreground">
                    Fast pickups, transparent tracking, and reliable delivery
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Growing Network</h3>
                  <p className="text-sm text-muted-foreground">
                    Strong courier partner support across PAN India
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 p-8 bg-card rounded-2xl border-2 border-primary/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground mb-4">
                To provide fast, reliable, and affordable courier services that empower small and medium businesses 
                to grow and reach customers across India.
              </p>
              <p className="text-muted-foreground">
                We focus on transparent tracking, easy booking processes, and building strong relationships with 
                our courier partners to ensure your shipments are handled with care.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs text-primary-foreground font-bold">✓</span>
                </div>
                <div>
                  <div className="font-semibold">Customer-Centric Approach</div>
                  <div className="text-sm text-muted-foreground">Your satisfaction is our priority</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs text-primary-foreground font-bold">✓</span>
                </div>
                <div>
                  <div className="font-semibold">Transparent Operations</div>
                  <div className="text-sm text-muted-foreground">Clear pricing and tracking</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs text-primary-foreground font-bold">✓</span>
                </div>
                <div>
                  <div className="font-semibold">Reliable Partners</div>
                  <div className="text-sm text-muted-foreground">Strong courier network</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { CreditCard, Copy, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { toast } from 'sonner';

export function PrePayment() {
  const [copied, setCopied] = useState(false);
  const upiId = 'navixaexpress@indie';

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    toast.success('UPI ID copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="payment" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pre-Payment Option</h2>
            <p className="text-lg text-muted-foreground">
              Prepaid customers can pay via UPI before pickup
            </p>
          </div>

          <Card className="border-2 border-primary/20">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
              </div>
              <CardTitle className="text-2xl">UPI Payment</CardTitle>
              <CardDescription className="text-base">
                Scan the QR code or use the UPI ID below to make payment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative w-full max-w-sm aspect-square bg-white rounded-2xl p-4 shadow-lg">
                  <img
                    src="/assets/generated/upi-qr-code.png"
                    alt="UPI QR Code for navixaexpress@indie"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="w-full max-w-sm">
                  <div className="flex items-center gap-2 p-4 bg-muted rounded-lg">
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground mb-1">UPI ID</div>
                      <div className="font-mono font-semibold text-lg">{upiId}</div>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleCopyUPI}
                      className="flex-shrink-0"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-xl p-6 space-y-4">
                <h3 className="font-semibold text-lg">Payment Instructions:</h3>
                <ol className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      1
                    </span>
                    <span>Scan the QR code above or pay using the UPI ID: <strong className="text-foreground">{upiId}</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      2
                    </span>
                    <span>Complete the payment and take a screenshot of the payment confirmation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      3
                    </span>
                    <span>Fill out the booking form below with your shipment details</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      4
                    </span>
                    <span>After submitting the form, you'll be redirected to WhatsApp where you can share the payment screenshot</span>
                  </li>
                </ol>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                <p>After payment, please share the payment screenshot on WhatsApp for verification</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

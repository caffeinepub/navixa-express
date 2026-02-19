import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Package, User, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';

interface FormData {
  senderName: string;
  senderMobile: string;
  senderAddress: string;
  senderCity: string;
  senderState: string;
  senderPincode: string;
  receiverName: string;
  receiverMobile: string;
  receiverAddress: string;
  receiverCity: string;
  receiverState: string;
  receiverPincode: string;
  packageWeight: string;
  numberOfBoxes: string;
  shipmentType: string;
  paymentType: string;
  specialInstructions: string;
}

export function BookingForm() {
  const [formData, setFormData] = useState<FormData>({
    senderName: '',
    senderMobile: '',
    senderAddress: '',
    senderCity: '',
    senderState: '',
    senderPincode: '',
    receiverName: '',
    receiverMobile: '',
    receiverAddress: '',
    receiverCity: '',
    receiverState: '',
    receiverPincode: '',
    packageWeight: '',
    numberOfBoxes: '',
    shipmentType: '',
    paymentType: '',
    specialInstructions: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    const requiredFields: (keyof FormData)[] = [
      'senderName',
      'senderMobile',
      'senderAddress',
      'senderCity',
      'senderState',
      'senderPincode',
      'receiverName',
      'receiverMobile',
      'receiverAddress',
      'receiverCity',
      'receiverState',
      'receiverPincode',
      'packageWeight',
      'numberOfBoxes',
      'shipmentType',
      'paymentType',
    ];

    for (const field of requiredFields) {
      if (!formData[field]) {
        toast.error(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }

    if (formData.senderMobile.length !== 10) {
      toast.error('Sender mobile number must be 10 digits');
      return false;
    }

    if (formData.receiverMobile.length !== 10) {
      toast.error('Receiver mobile number must be 10 digits');
      return false;
    }

    if (formData.senderPincode.length !== 6) {
      toast.error('Sender pincode must be 6 digits');
      return false;
    }

    if (formData.receiverPincode.length !== 6) {
      toast.error('Receiver pincode must be 6 digits');
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const whatsappMessage = `
*NEW COURIER BOOKING REQUEST*

*SENDER DETAILS:*
Name: ${formData.senderName}
Mobile: ${formData.senderMobile}
Address: ${formData.senderAddress}, ${formData.senderCity}, ${formData.senderState} - ${formData.senderPincode}

*RECEIVER DETAILS:*
Name: ${formData.receiverName}
Mobile: ${formData.receiverMobile}
Address: ${formData.receiverAddress}, ${formData.receiverCity}, ${formData.receiverState} - ${formData.receiverPincode}

*SHIPMENT DETAILS:*
Package Weight: ${formData.packageWeight}
Number of Boxes: ${formData.numberOfBoxes}
Shipment Type: ${formData.shipmentType}
Payment Type: ${formData.paymentType}
${formData.specialInstructions ? `Special Instructions: ${formData.specialInstructions}` : ''}

Please confirm the booking and provide pickup details.
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/918530661581?text=${encodedMessage}`;

    toast.success('Redirecting to WhatsApp...');
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <section id="booking-form" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Book Your Courier</h2>
            <p className="text-lg text-muted-foreground">
              Fill in the details below and we'll process your booking request
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-8">
              {/* Sender Details */}
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle>Sender Details</CardTitle>
                      <CardDescription>Information about the person sending the package</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="senderName">Full Name *</Label>
                      <Input
                        id="senderName"
                        placeholder="Enter sender's full name"
                        value={formData.senderName}
                        onChange={(e) => handleInputChange('senderName', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="senderMobile">Mobile Number *</Label>
                      <Input
                        id="senderMobile"
                        type="tel"
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        value={formData.senderMobile}
                        onChange={(e) => handleInputChange('senderMobile', e.target.value.replace(/\D/g, ''))}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="senderAddress">Full Pickup Address *</Label>
                    <Textarea
                      id="senderAddress"
                      placeholder="House No, Area, Landmark"
                      value={formData.senderAddress}
                      onChange={(e) => handleInputChange('senderAddress', e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="senderCity">City *</Label>
                      <Input
                        id="senderCity"
                        placeholder="City"
                        value={formData.senderCity}
                        onChange={(e) => handleInputChange('senderCity', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="senderState">State *</Label>
                      <Input
                        id="senderState"
                        placeholder="State"
                        value={formData.senderState}
                        onChange={(e) => handleInputChange('senderState', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="senderPincode">Pincode *</Label>
                      <Input
                        id="senderPincode"
                        type="tel"
                        placeholder="6-digit pincode"
                        maxLength={6}
                        value={formData.senderPincode}
                        onChange={(e) => handleInputChange('senderPincode', e.target.value.replace(/\D/g, ''))}
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Receiver Details */}
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle>Receiver Details</CardTitle>
                      <CardDescription>Information about the person receiving the package</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="receiverName">Full Name *</Label>
                      <Input
                        id="receiverName"
                        placeholder="Enter receiver's full name"
                        value={formData.receiverName}
                        onChange={(e) => handleInputChange('receiverName', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="receiverMobile">Mobile Number *</Label>
                      <Input
                        id="receiverMobile"
                        type="tel"
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        value={formData.receiverMobile}
                        onChange={(e) => handleInputChange('receiverMobile', e.target.value.replace(/\D/g, ''))}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="receiverAddress">Full Delivery Address *</Label>
                    <Textarea
                      id="receiverAddress"
                      placeholder="House No, Area, Landmark"
                      value={formData.receiverAddress}
                      onChange={(e) => handleInputChange('receiverAddress', e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="receiverCity">City *</Label>
                      <Input
                        id="receiverCity"
                        placeholder="City"
                        value={formData.receiverCity}
                        onChange={(e) => handleInputChange('receiverCity', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="receiverState">State *</Label>
                      <Input
                        id="receiverState"
                        placeholder="State"
                        value={formData.receiverState}
                        onChange={(e) => handleInputChange('receiverState', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="receiverPincode">Pincode *</Label>
                      <Input
                        id="receiverPincode"
                        type="tel"
                        placeholder="6-digit pincode"
                        maxLength={6}
                        value={formData.receiverPincode}
                        onChange={(e) => handleInputChange('receiverPincode', e.target.value.replace(/\D/g, ''))}
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipment Details */}
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle>Shipment Details</CardTitle>
                      <CardDescription>Information about the package being shipped</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="packageWeight">Package Weight *</Label>
                      <Input
                        id="packageWeight"
                        placeholder="e.g., 2 kg"
                        value={formData.packageWeight}
                        onChange={(e) => handleInputChange('packageWeight', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="numberOfBoxes">Number of Boxes *</Label>
                      <Input
                        id="numberOfBoxes"
                        type="number"
                        min="1"
                        placeholder="e.g., 1"
                        value={formData.numberOfBoxes}
                        onChange={(e) => handleInputChange('numberOfBoxes', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="shipmentType">Shipment Type *</Label>
                      <Select
                        value={formData.shipmentType}
                        onValueChange={(value) => handleInputChange('shipmentType', value)}
                        required
                      >
                        <SelectTrigger id="shipmentType">
                          <SelectValue placeholder="Select shipment type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Documents">Documents</SelectItem>
                          <SelectItem value="Non-Documents">Non-Documents</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="paymentType">Payment Type *</Label>
                      <Select
                        value={formData.paymentType}
                        onValueChange={(value) => handleInputChange('paymentType', value)}
                        required
                      >
                        <SelectTrigger id="paymentType">
                          <SelectValue placeholder="Select payment type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Prepaid">Prepaid</SelectItem>
                          <SelectItem value="COD">COD (Cash on Delivery)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialInstructions">Special Instructions (Optional)</Label>
                    <Textarea
                      id="specialInstructions"
                      placeholder="Any special handling instructions or notes"
                      value={formData.specialInstructions}
                      onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-center">
                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full md:w-auto min-w-[300px]">
                  <Phone className="mr-2 h-5 w-5" />
                  {isSubmitting ? 'Submitting...' : 'Submit & Send to WhatsApp'}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

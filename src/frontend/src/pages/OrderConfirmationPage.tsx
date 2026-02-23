import { useNavigate, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';
import PaymentUPIBlock from '@/components/PaymentUPIBlock';
import { CheckCircle } from 'lucide-react';

export default function OrderConfirmationPage() {
  const navigate = useNavigate();
  const searchParams = useSearch({ from: '/order-confirmation' });

  if (!searchParams.productName) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">No order data found</h1>
        <Button onClick={() => navigate({ to: '/products' })}>
          Browse Products
        </Button>
      </div>
    );
  }

  const totalAmount = searchParams.productPrice * searchParams.quantity;

  return (
    <>
      <Seo
        title="Order Confirmation"
        description="Your order has been received. Complete payment via UPI to confirm."
      />
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Success Message */}
            <div className="text-center mb-12">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Thank You for Your Order!
              </h1>
              <p className="text-lg text-muted-foreground">
                Please complete payment via UPI to confirm your order.
              </p>
            </div>

            {/* Order Summary */}
            <div className="bg-muted/50 rounded-lg p-6 mb-8 space-y-3">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Product:</span>
                  <span className="font-medium">{searchParams.productName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantity:</span>
                  <span className="font-medium">{searchParams.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{searchParams.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">{searchParams.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{searchParams.email}</span>
                </div>
                <div className="border-t border-border pt-3 mt-3">
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total Amount:</span>
                    <span className="font-bold text-primary">
                      ₹{totalAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* UPI Payment Block */}
            <PaymentUPIBlock />

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button
                variant="outline"
                onClick={() => navigate({ to: '/products' })}
                className="flex-1"
              >
                Continue Shopping
              </Button>
              <Button
                onClick={() => navigate({ to: '/contact' })}
                className="flex-1"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

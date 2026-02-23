import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default function PaymentUPIBlock() {
  const upiId = '7340565016@ybl';

  return (
    <Card>
      <CardHeader>
        <CardTitle>Complete Payment via UPI</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* UPI ID */}
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">UPI ID</p>
          <p className="text-2xl font-bold font-mono tracking-wide">{upiId}</p>
        </div>

        {/* QR Code */}
        <div className="flex justify-center">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <img
              src="/assets/generated/upi-qr-7340565016ybl.dim_512x512.png"
              alt="UPI QR Code for payment"
              className="w-64 h-64 md:w-80 md:h-80"
            />
          </div>
        </div>

        {/* Instructions */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Payment Method:</strong> Online UPI only. Cash on Delivery (COD) is not available.
            Please scan the QR code or use the UPI ID above to complete your payment.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

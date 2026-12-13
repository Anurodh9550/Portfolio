'use client';

import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
      <CheckCircle className="w-20 h-20 text-green-500" />
      <h1 className="text-3xl font-bold">Payment Successful!</h1>
      <p className="text-gray-400 text-center max-w-md">
        Your subscription is now active. Enjoy unlimited streaming on StreamVault.
      </p>
      <Link href="/" className="bg-netflix-red px-8 py-3 rounded font-semibold hover:bg-red-700 transition">
        Start Watching
      </Link>
    </div>
  );
}

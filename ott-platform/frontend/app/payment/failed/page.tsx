'use client';

import Link from 'next/link';
import { XCircle } from 'lucide-react';

export default function PaymentFailedPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
      <XCircle className="w-20 h-20 text-red-500" />
      <h1 className="text-3xl font-bold">Payment Failed</h1>
      <p className="text-gray-400 text-center max-w-md">
        Something went wrong with your payment. Please try again or use a different payment method.
      </p>
      <Link href="/plans" className="bg-netflix-red px-8 py-3 rounded font-semibold hover:bg-red-700 transition">
        Try Again
      </Link>
    </div>
  );
}

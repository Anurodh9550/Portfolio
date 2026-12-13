'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Check } from 'lucide-react';

declare global {
  interface Window { Razorpay: new (options: Record<string, unknown>) => { open: () => void } }
}

export default function PlansPage() {
  const router = useRouter();
  const { isAuthenticated } = useSelector((s: RootState) => s.auth);
  const [selected, setSelected] = useState('premium');

  const { data: plans } = useQuery({
    queryKey: ['plans'],
    queryFn: () => api.get('/subscriptions/plans/').then((r) => r.data),
  });

  const subscribe = async (planSlug: string) => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    const { data } = await api.post('/subscriptions/create/', { plan_slug: planSlug });

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => {
      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        order_id: data.order_id,
        name: 'StreamVault',
        description: `${data.plan.name} Subscription`,
        handler: async (response: Record<string, string>) => {
          await api.post('/subscriptions/verify/', {
            ...response,
            plan_slug: planSlug,
          });
          router.push('/payment/success');
        },
        theme: { color: '#E50914' },
      });
      rzp.open();
    };
    document.body.appendChild(script);
  };

  return (
    <div className="min-h-screen pt-24 px-4 md:px-12 pb-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">Choose Your Plan</h1>
      <p className="text-gray-400 text-center mb-12">Cancel anytime. No commitments.</p>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {(plans || []).map((plan: { slug: string; name: string; price_inr: number; features: string[]; max_quality: string }) => (
          <div
            key={plan.slug}
            onClick={() => setSelected(plan.slug)}
            className={`border rounded-lg p-6 cursor-pointer transition ${
              selected === plan.slug ? 'border-netflix-red bg-netflix-red/10' : 'border-gray-700 hover:border-gray-500'
            }`}
          >
            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
            <p className="text-3xl font-bold mb-4">₹{plan.price_inr}<span className="text-sm text-gray-400">/mo</span></p>
            <ul className="space-y-2 mb-6">
              {plan.features?.map((f: string) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-netflix-red" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={(e) => { e.stopPropagation(); subscribe(plan.slug); }}
              className="w-full bg-netflix-red py-2.5 rounded font-semibold hover:bg-red-700 transition"
            >
              Subscribe
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

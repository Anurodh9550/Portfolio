'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

export default function ProfilePage() {
  const { data, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => api.get('/users/profile/').then((r) => r.data),
  });

  const { data: subscription } = useQuery({
    queryKey: ['my-subscription'],
    queryFn: () => api.get('/subscriptions/me/').then((r) => r.data),
  });

  if (isLoading) return <div className="min-h-screen pt-24 flex justify-center"><div className="animate-spin w-10 h-10 border-4 border-netflix-red border-t-transparent rounded-full" /></div>;

  return (
    <div className="min-h-screen pt-24 px-4 md:px-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>
      <div className="bg-gray-900 rounded-lg p-6 space-y-4">
        <div>
          <p className="text-gray-400 text-sm">Name</p>
          <p className="text-lg">{data?.profile?.full_name || '—'}</p>
        </div>
        <div>
          <p className="text-gray-400 text-sm">Email</p>
          <p className="text-lg">{data?.user?.email}</p>
        </div>
        <div>
          <p className="text-gray-400 text-sm">Role</p>
          <p className="text-lg capitalize">{data?.user?.role}</p>
        </div>
        {subscription?.subscription && (
          <div>
            <p className="text-gray-400 text-sm">Subscription</p>
            <p className="text-lg">{subscription.subscription.plan.name} — {subscription.subscription.status}</p>
            <p className="text-sm text-gray-500">Expires: {new Date(subscription.subscription.expires_at).toLocaleDateString()}</p>
          </div>
        )}
      </div>
    </div>
  );
}

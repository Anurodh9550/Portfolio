'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const { user } = useSelector((s: RootState) => s.auth);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => api.get('/admin/dashboard/').then((r) => r.data),
    enabled: user?.role === 'admin',
  });

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen pt-24 text-center">
        <p className="text-xl mb-4">Admin access required</p>
        <Link href="/login" className="text-netflix-red hover:underline">Sign In</Link>
      </div>
    );
  }

  if (isLoading) return <div className="min-h-screen pt-24 flex justify-center"><div className="animate-spin w-10 h-10 border-4 border-netflix-red border-t-transparent rounded-full" /></div>;

  const stats = [
    { label: 'Total Users', value: data?.total_users },
    { label: 'Active Subscriptions', value: data?.active_subscriptions },
    { label: 'Total Revenue', value: `₹${data?.total_revenue_inr?.toLocaleString()}` },
    { label: 'Monthly Revenue', value: `₹${data?.monthly_revenue_inr?.toLocaleString()}` },
    { label: 'New Signups Today', value: data?.new_signups_today },
    { label: 'Total Movies', value: data?.total_movies },
  ];

  return (
    <div className="min-h-screen pt-24 px-4 md:px-12 pb-12">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
        {stats.map((s) => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-lg p-6">
            <p className="text-gray-400 text-sm mb-1">{s.label}</p>
            <p className="text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
      <h2 className="text-xl font-semibold mb-4">Most Watched Content</h2>
      <div className="bg-gray-900 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-800">
            <tr>
              <th className="text-left p-4">Title</th>
              <th className="text-right p-4">Views</th>
            </tr>
          </thead>
          <tbody>
            {data?.most_watched?.map((m: { id: string; title: string; view_count: number }) => (
              <tr key={m.id} className="border-t border-gray-800">
                <td className="p-4">{m.title}</td>
                <td className="p-4 text-right">{m.view_count?.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

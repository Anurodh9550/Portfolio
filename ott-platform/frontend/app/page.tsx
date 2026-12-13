'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import HeroBanner from '@/components/HeroBanner';
import ContentRow from '@/components/ContentRow';

export default function HomePage() {
  const { data, isLoading } = useQuery({
    queryKey: ['home'],
    queryFn: () => api.get('/movies/home/').then((r) => r.data),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      <HeroBanner movie={data?.hero} />
      <div className="relative -mt-32 z-10">
        <ContentRow title="Trending Now" items={data?.trending || []} />
        <ContentRow title="Latest Releases" items={data?.latest || []} />
        <ContentRow title="Popular Series" items={data?.popular_series || []} type="series" />
      </div>
    </div>
  );
}

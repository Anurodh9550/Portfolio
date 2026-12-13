'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Play } from 'lucide-react';
import api from '@/lib/api';

export default function SeriesDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: series, isLoading } = useQuery({
    queryKey: ['series', slug],
    queryFn: () => api.get(`/series/${slug}/`).then((r) => r.data),
    enabled: !!slug,
  });

  if (isLoading) return <div className="min-h-screen pt-24 flex justify-center"><div className="animate-spin w-10 h-10 border-4 border-netflix-red border-t-transparent rounded-full" /></div>;
  if (!series) return <div className="min-h-screen pt-24 text-center">Series not found</div>;

  return (
    <div className="min-h-screen pt-20 px-4 md:px-12 pb-12">
      <div className="flex flex-col md:flex-row gap-8 mb-12">
        <div className="w-48 flex-shrink-0">
          {series.poster_url && (
            <Image src={series.poster_url} alt={series.title} width={192} height={288} className="rounded" unoptimized />
          )}
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-4">{series.title}</h1>
          <p className="text-gray-300 mb-4">{series.description}</p>
          {series.rating_avg > 0 && <p className="text-yellow-400">★ {series.rating_avg}</p>}
        </div>
      </div>
      {series.seasons?.map((season: { id: string; season_number: number; title: string; episodes: { id: string; episode_number: number; title: string; duration_minutes: number; thumbnail_url: string }[] }) => (
        <div key={season.id} className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Season {season.season_number}{season.title ? `: ${season.title}` : ''}</h2>
          <div className="space-y-3">
            {season.episodes?.map((ep) => (
              <Link
                key={ep.id}
                href={`/watch/episode/${ep.id}`}
                className="flex items-center gap-4 p-3 rounded hover:bg-gray-900 transition group"
              >
                <span className="text-2xl font-light text-gray-500 w-8">{ep.episode_number}</span>
                {ep.thumbnail_url && (
                  <Image src={ep.thumbnail_url} alt={ep.title} width={120} height={68} className="rounded" unoptimized />
                )}
                <div className="flex-1">
                  <p className="font-medium group-hover:text-netflix-red transition">{ep.title}</p>
                  {ep.duration_minutes && <p className="text-sm text-gray-500">{ep.duration_minutes} min</p>}
                </div>
                <Play className="w-5 h-5 opacity-0 group-hover:opacity-100 transition" />
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

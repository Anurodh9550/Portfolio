'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Plus } from 'lucide-react';
import api from '@/lib/api';
import { formatDuration } from '@/lib/utils';

export default function MovieDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: movie, isLoading } = useQuery({
    queryKey: ['movie', slug],
    queryFn: () => api.get(`/movies/${slug}/`).then((r) => r.data),
    enabled: !!slug,
  });

  if (isLoading) return <div className="min-h-screen pt-24 flex justify-center"><div className="animate-spin w-10 h-10 border-4 border-netflix-red border-t-transparent rounded-full" /></div>;
  if (!movie) return <div className="min-h-screen pt-24 text-center">Movie not found</div>;

  return (
    <div className="min-h-screen">
      <div className="relative h-[50vh] md:h-[70vh]">
        {(movie.poster_url || movie.thumbnail_url) && (
          <Image src={movie.poster_url || movie.thumbnail_url} alt={movie.title} fill className="object-cover" unoptimized />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/60 to-transparent" />
        <div className="absolute bottom-8 left-4 md:left-12 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{movie.title}</h1>
          <div className="flex gap-4 text-sm text-gray-300 mb-4">
            {movie.release_year && <span>{movie.release_year}</span>}
            {movie.duration_minutes && <span>{formatDuration(movie.duration_minutes)}</span>}
            {movie.rating_avg > 0 && <span>★ {movie.rating_avg}</span>}
          </div>
          <div className="flex gap-3">
            <Link href={`/watch/movie/${slug}`} className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded font-semibold">
              <Play className="w-5 h-5 fill-black" /> Watch Now
            </Link>
            {movie.trailer_url && (
              <a href={movie.trailer_url} target="_blank" rel="noopener" className="flex items-center gap-2 bg-gray-600/80 px-6 py-2.5 rounded font-semibold">
                Trailer
              </a>
            )}
            <button className="flex items-center gap-2 border border-gray-500 px-4 py-2.5 rounded">
              <Plus className="w-5 h-5" /> My List
            </button>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-12 py-8 max-w-3xl">
        <p className="text-gray-300 leading-relaxed">{movie.description}</p>
        {movie.categories?.length > 0 && (
          <div className="mt-4 flex gap-2 flex-wrap">
            {movie.categories.map((c: { name: string }) => (
              <span key={c.name} className="text-xs border border-gray-600 px-3 py-1 rounded-full">{c.name}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

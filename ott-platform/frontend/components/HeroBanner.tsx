'use client';

import Link from 'next/link';
import { Play, Info } from 'lucide-react';
import Image from 'next/image';

interface HeroBannerProps {
  movie?: {
    id: string;
    title: string;
    slug: string;
    description?: string;
    poster_url?: string;
    thumbnail_url?: string;
  } | null;
}

export default function HeroBanner({ movie }: HeroBannerProps) {
  if (!movie) {
    return (
      <div className="h-[60vh] md:h-[80vh] bg-netflix-black flex items-center justify-center">
        <h1 className="text-4xl font-bold text-netflix-red">StreamVault</h1>
      </div>
    );
  }

  const bg = movie.poster_url || movie.thumbnail_url;

  return (
    <div className="relative h-[60vh] md:h-[80vh] w-full">
      {bg && (
        <Image src={bg} alt={movie.title} fill className="object-cover" priority unoptimized />
      )}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute bottom-[20%] left-4 md:left-12 max-w-xl z-10">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">{movie.title}</h1>
        {movie.description && (
          <p className="text-sm md:text-base text-gray-200 line-clamp-3 mb-6 drop-shadow">
            {movie.description}
          </p>
        )}
        <div className="flex gap-3">
          <Link
            href={`/watch/movie/${movie.slug}`}
            className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded font-semibold hover:bg-gray-200 transition"
          >
            <Play className="w-5 h-5 fill-black" /> Play
          </Link>
          <Link
            href={`/movie/${movie.slug}`}
            className="flex items-center gap-2 bg-gray-500/70 px-6 py-2.5 rounded font-semibold hover:bg-gray-500/90 transition"
          >
            <Info className="w-5 h-5" /> More Info
          </Link>
        </div>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import Image from 'next/image';

interface ContentItem {
  id: string;
  title: string;
  slug: string;
  poster_url?: string;
  thumbnail_url?: string;
}

interface ContentRowProps {
  title: string;
  items: ContentItem[];
  type?: 'movie' | 'series';
}

export default function ContentRow({ title, items, type = 'movie' }: ContentRowProps) {
  if (!items?.length) return null;

  return (
    <section className="mb-8 px-4 md:px-12">
      <h2 className="text-xl md:text-2xl font-semibold mb-4">{title}</h2>
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/${type}/${item.slug}`}
            className="flex-shrink-0 w-36 md:w-48 group relative"
          >
            <div className="aspect-[2/3] rounded overflow-hidden bg-gray-800 transition transform group-hover:scale-105 group-hover:z-10">
              {(item.poster_url || item.thumbnail_url) ? (
                <Image
                  src={item.poster_url || item.thumbnail_url || ''}
                  alt={item.title}
                  width={192}
                  height={288}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm p-2 text-center">
                  {item.title}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

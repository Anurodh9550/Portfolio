'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import ContentRow from '@/components/ContentRow';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');

  const handleSearch = (val: string) => {
    setQuery(val);
    clearTimeout((window as unknown as { _st?: ReturnType<typeof setTimeout> })._st);
    (window as unknown as { _st?: ReturnType<typeof setTimeout> })._st = setTimeout(() => setDebounced(val), 400);
  };

  const { data } = useQuery({
    queryKey: ['search', debounced],
    queryFn: () => api.get('/movies/search/', { params: { q: debounced } }).then((r) => r.data),
    enabled: debounced.length >= 2,
  });

  return (
    <div className="min-h-screen pt-24 px-4 md:px-12">
      <input
        type="text"
        placeholder="Search movies, series..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full max-w-2xl bg-gray-900 border border-gray-700 rounded px-6 py-4 text-lg outline-none focus:border-netflix-red"
        autoFocus
      />
      {data && (
        <div className="mt-8">
          <ContentRow title="Movies" items={data.movies || []} />
          <ContentRow title="Series" items={data.series || []} type="series" />
        </div>
      )}
    </div>
  );
}

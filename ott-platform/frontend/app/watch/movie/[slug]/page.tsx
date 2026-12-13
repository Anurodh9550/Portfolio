'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import api from '@/lib/api';
import VideoPlayer from '@/components/VideoPlayer';

export default function WatchMoviePage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();

  const { data, isLoading, error } = useQuery({
    queryKey: ['stream', 'movie', slug],
    queryFn: () => api.get(`/movies/${slug}/stream/`).then((r) => r.data),
    enabled: !!slug,
    retry: false,
  });

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full" /></div>;

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-xl">Subscription required to watch</p>
        <button onClick={() => router.push('/plans')} className="bg-netflix-red px-6 py-2 rounded">View Plans</button>
      </div>
    );
  }

  const saveProgress = async (seconds: number, duration: number) => {
    await api.post('/history/', {
      content_type: 'movie',
      content_id: slug,
      progress_seconds: seconds,
      duration_seconds: duration,
      completed: seconds >= duration * 0.9,
    });
  };

  return (
    <div className="min-h-screen bg-black pt-16">
      <VideoPlayer
        src={data.stream_url}
        introEnd={data.intro_end}
        onProgress={saveProgress}
      />
    </div>
  );
}

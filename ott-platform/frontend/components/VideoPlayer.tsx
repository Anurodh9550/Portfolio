'use client';

import { useEffect, useRef } from 'react';
import Hls from 'hls.js';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  onProgress?: (seconds: number, duration: number) => void;
  startAt?: number;
  introEnd?: number;
  onEnded?: () => void;
}

export default function VideoPlayer({
  src, poster, onProgress, startAt = 0, introEnd = 0, onEnded,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true });
      hls.loadSource(src);
      hls.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
    }

    if (startAt > 0) {
      video.addEventListener('loadedmetadata', () => { video.currentTime = startAt; });
    }

    const interval = setInterval(() => {
      if (video && !video.paused && onProgress) {
        onProgress(Math.floor(video.currentTime), Math.floor(video.duration || 0));
      }
    }, 30000);

    video.addEventListener('ended', () => onEnded?.());

    return () => {
      clearInterval(interval);
      hls?.destroy();
    };
  }, [src, startAt, onProgress, onEnded]);

  const skipIntro = () => {
    if (videoRef.current && introEnd > 0) {
      videoRef.current.currentTime = introEnd;
    }
  };

  return (
    <div className="relative w-full bg-black aspect-video">
      <video
        ref={videoRef}
        poster={poster}
        controls
        playsInline
        className="w-full h-full"
      />
      {introEnd > 0 && (
        <button
          onClick={skipIntro}
          className="absolute bottom-24 right-8 bg-white/20 backdrop-blur px-4 py-2 rounded border border-white/30 hover:bg-white/30 transition text-sm"
        >
          Skip Intro
        </button>
      )}
    </div>
  );
}

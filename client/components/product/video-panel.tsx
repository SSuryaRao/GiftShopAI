'use client';
import { useState } from 'react';

interface Props {
  videoUrl: string;
  title: string;
  imageUrl?: string;
}

function getYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function buildEmbedUrl(url: string): string {
  const ytId = getYouTubeId(url);
  if (ytId) {
    // youtube-nocookie.com has better embedding compatibility
    return `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`;
  }

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&muted=1`;
  }

  return url;
}

function isDirectVideo(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?|$)/i.test(url);
}

export function VideoPanel({ videoUrl, title, imageUrl }: Props) {
  const [started, setStarted] = useState(false);

  if (isDirectVideo(videoUrl)) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black">
        <video src={videoUrl} autoPlay muted controls playsInline className="max-h-full w-full" title={title} />
      </div>
    );
  }

  const ytId = getYouTubeId(videoUrl);
  const embedUrl = buildEmbedUrl(videoUrl);

  // Show thumbnail overlay first — clicking it loads the iframe with autoplay
  // This avoids the "Video unavailable" iframe showing with no fallback
  if (!started) {
    const thumbnail = ytId
      ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`
      : imageUrl;

    return (
      <div
        className="w-full h-full relative cursor-pointer group bg-black"
        onClick={() => setStarted(true)}
      >
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-900">
            <span className="text-5xl">🎁</span>
          </div>
        )}

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-black/70 flex items-center justify-center group-hover:bg-black/90 group-hover:scale-110 transition-all">
            <svg viewBox="0 0 24 24" fill="white" className="w-9 h-9 ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        <div className="absolute bottom-3 left-3 right-3 text-center">
          <span className="text-white text-xs bg-black/50 rounded-full px-3 py-1">
            Click to play
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-black">
      <iframe
        src={embedUrl}
        title={title}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}

export function VideoPlaceholder({ imageUrl, title }: { imageUrl?: string; title: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      {imageUrl ? (
        <img src={imageUrl} alt={title} className="max-h-full max-w-full object-contain" />
      ) : (
        <div className="text-center text-gray-400">
          <p className="text-4xl mb-2">🎁</p>
          <p className="text-sm">No video available</p>
        </div>
      )}
    </div>
  );
}

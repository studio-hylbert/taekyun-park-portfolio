"use client";

import Image from "next/image";
import { useState } from "react";
import { embedUrl, thumbUrl, watchUrl, type Video } from "@/content/videos";

/**
 * Click-to-play gallery. Nothing from YouTube loads until a tile is activated,
 * so the page costs one still image per video instead of an iframe each.
 */
export default function VideoGallery({ videos }: { videos: Video[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
      {videos.map((video) => {
        const isPlaying = playing === video.id;
        return (
          <li key={video.id}>
            <div className="relative aspect-video overflow-hidden bg-ink">
              {isPlaying ? (
                <iframe
                  src={embedUrl(video)}
                  title={`${video.title} (${video.year})`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(video.id)}
                  aria-label={`Play ${video.title}, ${video.duration}`}
                  className="group absolute inset-0 block h-full w-full cursor-pointer"
                >
                  <Image
                    src={thumbUrl(video)}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.02] group-hover:opacity-90"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-ink/20 transition-colors duration-300 group-hover:bg-ink/10"
                  />
                  {/* Play affordance: an outlined triangle rather than a logo,
                      so the tile stays inside the site's own palette. */}
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 backdrop-blur-[2px] transition-colors duration-300 group-hover:border-white group-hover:bg-white/10"
                  >
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-white">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span
                    aria-hidden
                    className="eyebrow absolute bottom-3 right-3 bg-ink/70 px-2 py-1 text-white/90"
                  >
                    {video.duration}
                  </span>
                </button>
              )}
            </div>

            <div className="mt-5 flex items-baseline gap-6">
              <span className="eyebrow w-12 shrink-0 text-ink-muted">
                {video.year}
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-xl leading-snug text-ink">
                  {video.title}
                </h3>
                {video.detail && (
                  <p className="mt-1 text-[0.95rem] text-ink-muted">
                    {video.detail}
                  </p>
                )}
                {video.note && (
                  <p className="mt-1 text-[0.95rem] italic text-ink-muted">
                    {video.note}
                  </p>
                )}
                {video.titleKo && (
                  <p className="mt-1 text-[0.9rem] text-ink-muted" lang="ko">
                    {video.titleKo}
                  </p>
                )}
                <a
                  href={watchUrl(video)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow mt-3 inline-block text-ink-muted transition-colors hover:text-ink"
                >
                  Watch on YouTube
                </a>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

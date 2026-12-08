"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Film,
} from "lucide-react";

const TOUR_FRAMES = [
  {
    src: "/images/office-exterior.jpg",
    caption: "01 / HQ Architectural Exterior Concept",
  },
  {
    src: "/images/office-reception.jpg",
    caption: "02 / Executive Glass Reception & Meeting Suites",
  },
  {
    src: "/images/office-workstations.jpg",
    caption: "03 / Engineering & Digital Marketing Floor",
  },
];

export function OfficeVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasVideoFile, setHasVideoFile] = useState<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  // Probe whether an actual supplied /videos/office-tour.mp4 exists
  useEffect(() => {
    let active = true;
    fetch("/videos/office-tour.mp4", { method: "HEAD" })
      .then((res) => {
        if (active) setHasVideoFile(res.ok);
      })
      .catch(() => {
        if (active) setHasVideoFile(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Placeholder interactive reel playback when supplied video is unavailable
  useEffect(() => {
    if (hasVideoFile !== false || !isPlaying) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 2;
        if (next >= 100) {
          setSlideIndex((s) => (s + 1) % TOUR_FRAMES.length);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [hasVideoFile, isPlaying]);

  const togglePlay = () => {
    if (hasVideoFile && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const toggleMute = () => {
    if (hasVideoFile && videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    } else {
      setIsMuted((prev) => !prev);
    }
  };

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      containerRef.current.requestFullscreen?.().catch(() => {});
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setProgress(val);
    if (hasVideoFile && videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = (val / 100) * videoRef.current.duration;
    }
  };

  return (
    <section
      aria-label="Office Video"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#FF2020]">
            WORKSPACE TOUR
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-white">
            EXPERIENCE <span className="text-hollow-red">OUR WORKSPACE.</span>
          </h2>
        </div>

        <p className="max-w-md text-xs sm:text-sm text-white/75">
          {hasVideoFile
            ? "Playing the supplied WORLD BUILDING office tour video."
            : "Supplied office video file not yet uploaded — displaying an interactive replaceable workspace preview reel (drop public/videos/office-tour.mp4 to activate)."}
        </p>
      </div>

      {/* Black Glass Video Frame with Red Neon Border */}
      <div
        ref={containerRef}
        className="glass-panel-obsidian relative overflow-hidden rounded-3xl border border-[#FF2020]/55 p-3 sm:p-4 shadow-[0_24px_75px_rgba(0,0,0,0.85),0_0_36px_rgba(255,32,32,0.22)]"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
          {hasVideoFile ? (
            <video
              ref={videoRef}
              src="/videos/office-tour.mp4"
              poster="/images/office-exterior.jpg"
              playsInline
              onTimeUpdate={() => {
                if (!videoRef.current?.duration) return;
                setProgress(
                  (videoRef.current.currentTime / videoRef.current.duration) *
                    100
                );
              }}
              onEnded={() => setIsPlaying(false)}
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              <Image
                src={TOUR_FRAMES[slideIndex].src}
                alt={TOUR_FRAMES[slideIndex].caption}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover transition-all duration-700"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />

              {/* Replaceable Video Placeholder Badge */}
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF2020]/60 bg-black/75 px-3 py-1 font-tech text-[9px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  <Film className="h-3 w-3 text-[#FF2020]" />
                  REPLACEABLE VIDEO SLOT (/videos/office-tour.mp4)
                </span>
              </div>

              <div className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-tech text-[9px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                {TOUR_FRAMES[slideIndex].caption}
              </div>
            </>
          )}

          {/* Central Play Overlay when paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play workspace video"
              className="absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/15"
            >
              <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-[#FF2020] bg-black/75 text-white shadow-[0_0_32px_rgba(255,32,32,0.55)] backdrop-blur-md transition hover:scale-110">
                <Play className="h-7 w-7 translate-x-0.5 text-white" />
              </span>
            </button>
          )}
        </div>

        {/* Custom Glass Controls Bar */}
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-black/70 px-4 py-3 backdrop-blur-md">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white hover:border-[#FF2020] hover:bg-[#FF2020]/20"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(progress)}
            onChange={handleSeek}
            aria-label="Seek video progress"
            className="h-1.5 flex-1 cursor-pointer accent-[#FF2020]"
          />

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white hover:border-[#FF2020]"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-[#FF2020]" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Toggle fullscreen"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white hover:border-[#FF2020]"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { FILM } from "./film";

/**
 * The PBS film in the homepage hero.
 * The cover is a real link to the film. It plays in place when the browser has the film
 * ready. Some iPhones drop it while the page loads (readyState 0, networkState 3) and then
 * sit on the first frame forever, though the same file plays when opened directly. In that
 * case we let the link open it.
 */
export default function HeroVideo() {
  const video = useRef(null);
  const [started, setStarted] = useState(false);

  const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

  // Safety net: if it still has not moved a few seconds after the tap, open it directly.
  useEffect(() => {
    if (!started) return;
    const id = setTimeout(() => {
      const el = video.current;
      if (!el || el.currentTime > 0) return;
      if (isTouch() || el.networkState === 3) window.location.href = FILM.small;
    }, 3500);
    return () => clearTimeout(id);
  }, [started]);

  const play = (e) => {
    const el = video.current;
    const dropped = !el || el.networkState === 3 || el.error;
    if (dropped || (isTouch() && el.readyState === 0)) return; // the link opens the film
    e.preventDefault();
    setStarted(true);
    el.play().catch((err) => {
      if (err?.name !== "AbortError") window.location.href = FILM.small;
    });
  };

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl shadow-black/50 ring-1 ring-white/15">
        <video
          ref={video}
          controls
          playsInline
          preload="metadata"
          poster={FILM.thumbnail}
          width={1280}
          height={720}
          aria-label={FILM.title}
          className="absolute inset-0 h-full w-full"
        >
          <source src={FILM.full} type="video/mp4" media="(min-width: 1024px) and (hover: hover) and (pointer: fine)" />
          <source src={FILM.small} type="video/mp4" />
          <track kind="captions" src={FILM.captions} srcLang="en" label="English" />
        </video>
        {!started && (
          <a
            href={FILM.small}
            onClick={play}
            aria-label={`Play video: ${FILM.title}, 3 minutes 45 seconds`}
            className="group absolute inset-0 block text-left focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#8AD5B7]"
          >
            <img src={FILM.poster} alt="" width={1280} height={720} className="absolute inset-0 h-full w-full object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#101413]/90 via-[#101413]/20 to-transparent" />
            <span aria-hidden="true" className="absolute left-1/2 top-[44%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#8AD5B7] text-[#1E2322] shadow-lg shadow-black/40 transition-transform group-hover:scale-110 motion-reduce:transition-none sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 sm:h-9 sm:w-9 fill-current" />
            </span>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
              <span>
                <span className="block text-lg font-semibold leading-snug sm:text-xl">See how PBS works</span>
                <span className="hidden text-sm text-[#D3DCD9] sm:block">One owner, three buildings, one missed letter</span>
              </span>
              <span className="rounded-md bg-black/70 px-2 py-1 text-sm font-medium tabular-nums">3:45</span>
            </span>
          </a>
        )}
      </div>
      <p className="mt-3 text-[15px] lg:hidden">
        <a href={FILM.small} className="py-0.5 text-[#8AD5B7] underline underline-offset-4">Trouble playing? Open the video</a>
      </p>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { FILM } from "./film";

/**
 * The PBS film in the homepage hero.
 * The <video> and its files are in the server's HTML, and the cover is a real link to the
 * film. A tap plays it in place; if this script never runs, or the browser refuses to
 * play in place (seen on an iPhone), the film opens on its own instead of doing nothing.
 */
export default function HeroVideo() {
  const video = useRef(null);
  const [started, setStarted] = useState(false);

  const [stuck, setStuck] = useState(false);

  // If the film has not moved 6 seconds after a tap, offer the direct link and note the
  // player's state in the site's own access log (no personal details).
  useEffect(() => {
    if (!started) return;
    const id = setTimeout(() => {
      const el = video.current;
      if (!el || el.currentTime > 0) return;
      setStuck(true);
      const state = `r${el.readyState}-n${el.networkState}-e${el.error?.code ?? 0}-p${el.paused ? 1 : 0}-w${window.innerWidth}`;
      fetch(`/videos/pbs-rays-three-buildings.en.vtt?stalled=${state}`, { cache: "no-store" }).catch(() => {});
    }, 6000);
    return () => clearTimeout(id);
  }, [started]);

  const play = (e) => {
    const el = video.current;
    const start = el?.play?.();
    if (!start) return; // let the link open the film
    e.preventDefault();
    setStarted(true);
    start.catch((err) => {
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
      <p className={`mt-3 text-[15px] ${stuck ? "" : "lg:hidden"}`}>
        <a href={FILM.small} className="py-0.5 text-[#8AD5B7] underline underline-offset-4">Trouble playing? Open the video</a>
      </p>
    </div>
  );
}

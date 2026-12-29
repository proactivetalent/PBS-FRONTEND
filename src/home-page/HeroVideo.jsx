"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { FILM } from "./film";

/** The PBS film in the homepage hero. Nothing downloads but the still until someone presses play. */
export default function HeroVideo() {
  const video = useRef(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const el = video.current;
    el.src = window.matchMedia("(max-width: 1023px)").matches ? FILM.small : FILM.full;
    setStarted(true);
    el.play().catch(() => {});
    el.focus();
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl shadow-black/50 ring-1 ring-white/15">
      <video
        ref={video}
        controls={started}
        playsInline
        preload="none"
        tabIndex={started ? 0 : -1}
        aria-label={FILM.title}
        className="absolute inset-0 h-full w-full"
      >
        <track kind="captions" src={FILM.captions} srcLang="en" label="English" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label={`Play video: ${FILM.title}, 3 minutes 45 seconds`}
          className="group absolute inset-0 text-left focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#8AD5B7]"
        >
          <img src={FILM.poster} alt="" width={1280} height={720} className="absolute inset-0 h-full w-full object-cover" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#101413]/90 via-[#101413]/20 to-transparent" />
          <span aria-hidden="true" className="absolute left-1/2 top-[44%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#8AD5B7] text-[#1E2322] shadow-lg shadow-black/40 transition-transform group-hover:scale-110 motion-reduce:transition-none sm:h-20 sm:w-20">
            <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" />
          </span>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
            <span>
              <span className="block text-lg font-semibold leading-snug sm:text-xl">See how PBS works</span>
              <span className="hidden text-sm text-[#D3DCD9] sm:block">One owner, three buildings, one missed letter</span>
            </span>
            <span className="rounded-md bg-black/70 px-2 py-1 text-sm font-medium tabular-nums">3:45</span>
          </span>
        </button>
      )}
    </div>
  );
}

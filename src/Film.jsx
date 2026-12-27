import { useState, useRef, useEffect } from "react";
import { Play } from "lucide-react";
import films from "./films.json";
let foreground;
export function Film({ slug, lazy = false }) {
  const movie = films[slug],
    root = useRef(null),
    player = useRef(null);
  const [state, set] = useState("poster");
  const src = "/media/" + slug,
    poster = src + ".webp";
  const label = "Play film · " + movie.seconds + "s" + " — " + movie.title;
  useEffect(() => {
    const video = player.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.current?.pause();
    });
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      if (foreground === video) foreground = null;
    };
  }, []);
  function play() {
    const video = player.current;
    video.src = src + ".mp4";
    set("loading");
    requestAnimationFrame(() => video.focus({ preventScroll: true }));
    video.play().catch(() => {
      if (video.error) set("error");
      else set("ready");
    });
  }
  return (
    <div ref={root} className="film">
      <video
        aria-description={movie.chapters.join(". ")}
        ref={player}
        hidden={state === "poster" || state === "error"}
        controls
        playsInline
        preload="none"
        aria-label={label}
        onError={() => set("error")}
        onPlay={(e) => {
          if (foreground !== e.currentTarget) foreground?.pause();
          foreground = e.currentTarget;
          set("ready");
        }}
      />
      {(state === "poster" || state === "error") && (
        <>
          <img
            src={poster}
            alt={movie.title + " application screen"}
            width="1920"
            height="1080"
            loading={lazy ? "lazy" : "eager"}
          />
          <button className="play" aria-label={label} onClick={play}>
            <Play size={15} fill="currentColor" />
            Play film · {movie.seconds}s
          </button>
        </>
      )}
      {state === "loading" && <span role="status">Loading film…</span>}
      {state === "error" && (
        <span role="alert">Video unavailable. Retry or read the study.</span>
      )}
    </div>
  );
}
export function FilmNotes({ slug }) {
  return (
    <details className="notes">
      <summary>Video description</summary>
      <p>{films[slug].chapters.join(". ")}.</p>
    </details>
  );
}

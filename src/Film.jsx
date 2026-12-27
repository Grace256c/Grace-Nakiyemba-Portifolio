import { useState, useRef } from "react";
import { Play, X } from "lucide-react";
import films from "./films.json";

export function Film({ slug, lazy = false }) {
  const movie = films[slug],
    src = "/media/" + slug;
  const modal = useRef(null),
    trigger = useRef(null),
    player = useRef(null);
  const [state, set] = useState("idle");
  function play() {
    const video = player.current;
    if (!modal.current.open) modal.current.showModal();
    set("loading");
    video.src = src + ".mp4";
    video.focus({ preventScroll: true });
    video.play().catch((error) => {
      if (modal.current?.open && error.name !== "AbortError")
        set(video.error ? "error" : "blocked");
    });
  }
  function stop() {
    const video = player.current;
    video.pause();
    video.removeAttribute("src");
    video.load();
    set("idle");
    trigger.current.focus({ preventScroll: true });
  }
  return (
    <>
      <button
        type="button"
        className="film"
        ref={trigger}
        onClick={play}
        aria-haspopup="dialog"
        aria-label={`Play film · ${movie.seconds}s — ${movie.title}`}
      >
        <img
          src={src + ".webp"}
          alt=""
          width="1920"
          height="1080"
          loading={lazy ? "lazy" : "eager"}
        />
        <span className="play">
          <Play size={15} fill="currentColor" />
          Play film · {movie.seconds}s
        </span>
      </button>
      <dialog
        ref={modal}
        className="cinema"
        onClose={stop}
        aria-label={movie.title + " film"}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current.close();
        }}
      >
        <div className="movieBar">
          <strong>{movie.title}</strong>
          <button
            type="button"
            onClick={() => modal.current.close()}
            aria-label="Close film"
          >
            Close <X />
          </button>
        </div>
        <div className="screen">
          <video
            ref={player}
            aria-label={movie.title}
            aria-description={movie.chapters.join(". ")}
            controls
            playsInline
            preload="none"
            onError={() => {
              if (modal.current?.open) set("error");
            }}
            onWaiting={() => set("loading")}
            onPlaying={() => set("playing")}
            onCanPlay={() => set((s) => (s === "loading" ? "ready" : s))}
          />
          {state === "loading" && <span role="status">Loading film…</span>}
          {state === "blocked" && (
            <span role="status">Press play to start.</span>
          )}
          {state === "error" && (
            <div role="alert">
              <img src={src + ".webp"} alt={movie.title + " preview"} />
              <div>
                Film unavailable.{" "}
                <button type="button" onClick={play}>
                  Try again
                </button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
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

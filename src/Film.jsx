import { useState, useRef, useEffect } from "react";
import { Play } from "lucide-react";
import films from "./films.json";
let foreground;
export function Film({ slug, preview = false }) {
  const movie = films[slug],
    root = useRef(null),
    player = useRef(null);
  const [state, set] = useState("poster");
  const src = "/media/" + slug,
    poster = src + ".webp";
  const label =
    (preview ? "Preview · 7s" : "Play film · " + movie.seconds + "s") +
    " — " +
    movie.title;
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
    video.src = src + (preview ? "-preview" : "") + ".mp4";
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
        onEnded={() => {
          if (preview) set("poster");
        }}
      />
      {(state === "poster" || state === "error") && (
        <>
          <img
            src={poster}
            alt={movie.title + " application screen"}
            width="1280"
            height="720"
            loading={preview ? "lazy" : "eager"}
          />
          <button className="play" aria-label={label} onClick={play}>
            <Play size={15} fill="currentColor" />
            {preview ? "Preview" : "Play film"} · {preview ? 7 : movie.seconds}s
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
      {slug === "wano256" && (
        <p>
          Lake Bunyonyi image by flowcomm via Wikimedia Commons,{" "}
          <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.
          Shown within LocalLink.
        </p>
      )}
    </details>
  );
}

export function Reel() {
  const dialog = useRef(null),
    screen = useRef(null);
  const [failed, setFailed] = useState(false);
  function open() {
    const el = screen.current;
    dialog.current.showModal();
    setFailed(false);
    el.src = "/media/reel.mp4";
    el.play().catch(() => {
      if (el.error) setFailed(true);
    });
  }
  return (
    <>
      <button className="reel" aria-haspopup="dialog" onClick={open}>
        <span>
          <Play fill="currentColor" />
        </span>
        Play showreel <time dateTime="PT24S">00:24</time>
      </button>
      <dialog
        ref={dialog}
        aria-label="Engineering showreel"
        onClose={() => screen.current.pause()}
      >
        <div>
          <strong>Engineering showreel</strong>
          <button onClick={() => dialog.current.close()}>Close ×</button>
        </div>
        <video
          controls
          playsInline
          aria-label="Grace Nakiyemba project highlights"
          aria-describedby="reel-notes"
          ref={screen}
          onPlay={(e) => {
            if (foreground !== e.currentTarget) foreground?.pause();
            foreground = e.currentTarget;
          }}
          onError={() => setFailed(true)}
          preload="none"
        />
        {failed && (
          <p role="alert">
            Video unavailable. Close this window to see the project stills.
          </p>
        )}
        <p id="reel-notes">
          Sauti Yo’s guided questions, LocalLink’s destination guide, a Mwalimu
          sample paper, NetSage telemetry, AmaniCare onboarding and the Open
          Data Ensemble website.
        </p>
      </dialog>
    </>
  );
}

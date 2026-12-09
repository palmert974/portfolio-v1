import { useCallback, useEffect, useRef, useState } from "react";
import { highlights } from "../../data/content.js";
import "./Highlights.scss";

// Photo slideshow built on CSS scroll-snap, so swiping works natively on phones.
export default function Highlights() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (i + highlights.length) % highlights.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    setIndex(next);
  }, []);

  // Keep the dots in sync when someone swipes or scrolls the track.
  const onScroll = () => {
    const track = trackRef.current;
    if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduceMotion) return undefined;
    const timer = setInterval(() => goTo(index + 1), 6000);
    return () => clearInterval(timer);
  }, [index, paused, goTo]);

  return (
    <div
      className="slides"
      aria-roledescription="carousel"
      aria-label="Photo highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="slides__track"
        ref={trackRef}
        onScroll={onScroll}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(index + 1);
          if (e.key === "ArrowLeft") goTo(index - 1);
        }}
      >
        {highlights.map((h, i) => (
          <figure
            className="slides__slide"
            key={h.src}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${highlights.length}`}
          >
            <div className="slides__media" style={{ "--img": `url("${h.src}")` }}>
              <img src={h.src} alt={h.alt} loading={i === 0 ? "eager" : "lazy"} />
            </div>
            <figcaption className="slides__caption">
              <h3 className="slides__title">{h.title}</h3>
              <p className="slides__text">
                {h.text}{" "}
                {h.link && (
                  <a href={h.link.href} target="_blank" rel="noreferrer">
                    {h.link.label}
                  </a>
                )}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="slides__controls">
        <div className="slides__dots" role="group" aria-label="Choose a photo">
          {highlights.map((h, i) => (
            <button
              key={h.src}
              type="button"
              className="slides__dot"
              aria-label={`Photo ${i + 1}: ${h.title}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className="slides__arrows">
          <button type="button" className="slides__arrow" onClick={() => goTo(index - 1)} aria-label="Previous photo">
            ‹
          </button>
          <button type="button" className="slides__arrow" onClick={() => goTo(index + 1)} aria-label="Next photo">
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

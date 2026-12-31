"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { City } from "@/content/types";

type RouteDay = { city: City; title: string; body: string; heading: string; kinds?: string[] };

type Props = {
  label: string;
  previous: string;
  next: string;
  days: RouteDay[];
  cities: { key: City; name: string; nights: string }[];
};

const WIDTH = 1200;
const HEIGHT = 330;
const STEP = 82;
const START = (WIDTH - 14 * STEP) / 2;

/** The ribbon swings up, down and up again, one swing for each city. Longer stays swing further. */
function height(day: number, stays: number[]) {
  let from = 0;
  for (const [i, length] of stays.entries()) {
    if (day <= from + length || i === stays.length - 1) {
      const t = Math.min(1, (day - from) / length);
      return HEIGHT / 2 + (i % 2 ? 1 : -1) * 15.5 * length * Math.sin(Math.PI * t);
    }
    from += length;
  }
  return HEIGHT / 2;
}

export function DayRoute({ label, previous, next, days, cities }: Props) {
  const [{ current, forward }, setShown] = useState({ current: 0, forward: true });
  const stones = useRef<(HTMLButtonElement | null)[]>([]);
  const day = days[current];
  const last = days.length - 1;
  const stays = cities.map((city) => days.filter((item) => item.city === city.key).length);

  const show = (target: number, focus = false) => {
    if (target === current) return;
    setShown({ current: target, forward: target > current });
    const stone = stones.current[target];
    if (focus) stone?.focus({ preventScroll: true });
    // On phones the ribbon is wider than the screen, so bring the chosen stone to the middle.
    const strip = stone?.closest<HTMLElement>(".route__strip");
    if (stone && strip) strip.scrollTo({ left: stone.offsetLeft - strip.clientWidth / 2, behavior: "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const target = {
      ArrowRight: Math.min(current + 1, last),
      ArrowDown: Math.min(current + 1, last),
      ArrowLeft: Math.max(current - 1, 0),
      ArrowUp: Math.max(current - 1, 0),
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    show(target, true);
  };

  // The ribbon comes in from beyond the left edge of the page and leaves past the right.
  const line = Array.from({ length: 141 }, (_, i) => `${(START + (i / 10) * STEP).toFixed(1)} ${height(i / 10, stays).toFixed(1)}`);
  const path = `M-760 150C-520 40 ${START - 260} 319 ${line.join("L")}C${WIDTH + 194} 296 ${WIDTH + 420} 60 ${WIDTH + 760} 170`;

  return (
    <div className="route">
      <div className="route__strip" data-lenis-prevent-touch="">
        <div className="route__track">
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
            <defs>
              <linearGradient id="route-silk" gradientUnits="userSpaceOnUse" x1="-760" x2="1960" y1="0" y2="0">
                {[0, 0.1, 0.2, 0.31, 0.4, 0.48, 0.57, 0.66, 0.74, 0.84, 0.93, 1].map((offset, i) => (
                  <stop key={offset} offset={offset} stopColor={i % 2 ? "#d94032" : "#8e1f1a"} />
                ))}
              </linearGradient>
            </defs>
            <path className="route__silk route__silk--trim" pathLength={1} d={path} />
            <path className="route__silk" pathLength={1} d={path} />
          </svg>
          {cities.map((city, i) => {
            const from = stays.slice(0, i).reduce((sum, n) => sum + n, 0);
            const middle = from + stays[i] / 2;
            return (
              <p
                key={city.key}
                className="route__city"
                data-on={city.key === day.city}
                style={{
                  left: `${((START + middle * STEP) / WIDTH) * 100}%`,
                  top: `${((HEIGHT / 2 + (i % 2 ? -34 : 40)) / HEIGHT) * 100}%`,
                }}
                aria-hidden="true"
              >
                <strong>{city.name}</strong> {city.nights}
              </p>
            );
          })}
          <div role="tablist" aria-label={label} onKeyDown={onKeyDown}>
            {days.map((item, i) => (
              <button
                key={item.heading}
                ref={(node) => {
                  stones.current[i] = node;
                }}
                type="button"
                role="tab"
                id={`stone-${i + 1}`}
                aria-selected={i === current}
                aria-controls="day-panel"
                aria-label={`${item.heading}: ${item.title}`}
                tabIndex={i === current ? 0 : -1}
                className={`stone ${i % 2 === 0 ? "stone--black" : "stone--white"}`}
                style={{
                  left: `${((START + (i + 0.5) * STEP) / WIDTH) * 100}%`,
                  top: `${(height(i + 0.5, stays) / HEIGHT) * 100}%`,
                  transitionDelay: `${i * 45}ms`,
                }}
                onClick={() => show(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="route__day">
        <div className="route__pictures" aria-hidden="true">
          {cities.map((city) => (
            <img
              key={city.key}
              className={`route__picture route__picture--${city.key}`}
              src={`/scenes/${city.key}-flat.webp`}
              alt=""
              width={1400}
              height={875}
              loading="lazy"
              data-on={city.key === day.city}
            />
          ))}
        </div>
        <div className="route__details">
          <div id="day-panel" role="tabpanel" aria-labelledby={`stone-${current + 1}`}>
            <div key={current} className="route__text" data-forward={forward}>
              <p className="route__heading">{day.heading}</p>
              <h3>{day.title}</h3>
              <p>{day.body}</p>
              {day.kinds && (
                <ul className="kinds">
                  {day.kinds.map((kind) => (
                    <li key={kind}>{kind}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="route__buttons">
            <button type="button" aria-label={previous} disabled={current === 0} onClick={() => show(current - 1)}>
              <Arrow flip />
            </button>
            <button type="button" aria-label={next} disabled={current === last} onClick={() => show(current + 1)}>
              <Arrow />
            </button>
            <p aria-hidden="true">
              {current + 1} / {days.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" style={flip ? { rotate: "180deg" } : undefined}>
      <path d="M4 11h13M11.5 5l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

const spotlightRadius = 240;

function moveSpotlight(list: HTMLDivElement, clientX: number, clientY: number) {
  const cards = Array.from(list.querySelectorAll<HTMLElement>(':scope > article'), (card) => ({
    card,
    bounds: card.getBoundingClientRect(),
  }));

  for (const { card, bounds } of cards) {
    const x = clientX - bounds.left;
    const y = clientY - bounds.top;
    const distance = Math.hypot(
      Math.max(-x, 0, x - bounds.width),
      Math.max(-y, 0, y - bounds.height)
    );
    const inRange = distance < spotlightRadius;

    if (inRange) {
      card.style.setProperty('--spotlight-x', `${x}px`);
      card.style.setProperty('--spotlight-y', `${y}px`);
    }
    card.toggleAttribute('data-spotlight', inRange);
  }
}

export default function ProjectCardList({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    let pointer: { x: number; y: number } | undefined;
    let frame: number | undefined;
    let hasSpotlight = false;

    const refreshSpotlight = () => {
      frame = undefined;
      if (pointer && list.contains(document.elementFromPoint(pointer.x, pointer.y))) {
        moveSpotlight(list, pointer.x, pointer.y);
        hasSpotlight = true;
      } else if (hasSpotlight) {
        for (const card of list.querySelectorAll(':scope > article[data-spotlight]')) {
          card.removeAttribute('data-spotlight');
        }
        hasSpotlight = false;
      }
    };

    function scheduleRefresh() {
      if (frame === undefined && (pointer || hasSpotlight)) {
        frame = requestAnimationFrame(refreshSpotlight);
      }
    }

    function clearPointer() {
      pointer = undefined;
      scheduleRefresh();
    }

    window.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType !== 'mouse') {
          clearPointer();
          return;
        }

        pointer = { x: event.clientX, y: event.clientY };
        if (hasSpotlight || (event.target instanceof Node && list.contains(event.target))) {
          scheduleRefresh();
        }
      },
      options
    );
    window.addEventListener(
      'pointerout',
      (event) => {
        if (event.relatedTarget === null) clearPointer();
      },
      options
    );
    window.addEventListener('blur', clearPointer, options);
    // Scrolling moves cards under a stationary pointer, including into and out of the list.
    window.addEventListener('scroll', scheduleRefresh, { ...options, capture: true });
    window.addEventListener('resize', scheduleRefresh, options);

    return () => {
      listeners.abort();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={listRef}
      className="grid gap-6 sm:grid-cols-2"
      style={{ '--spotlight-radius': `${spotlightRadius}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}

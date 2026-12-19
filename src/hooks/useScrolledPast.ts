import { useEffect, useState } from 'react';

/**
 * True once the given element has scrolled up behind the sticky header.
 *
 * `offsetPx` should match the header height so the handoff happens exactly as
 * the element disappears underneath it rather than at the viewport edge.
 */
export function useScrolledPast(elementId: string, offsetPx: number): boolean {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const target = document.getElementById(elementId);
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Out of view *and* above us — scrolling back up reverses it.
        setPassed(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { rootMargin: `-${offsetPx}px 0px 0px 0px`, threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [elementId, offsetPx]);

  return passed;
}

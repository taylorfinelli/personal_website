import { useEffect, useState } from 'react';

/**
 * Tracks which section id is currently nearest the top of the viewport so the
 * navigation can mark the matching link as current. A single observer watches
 * every section; nothing runs on scroll.
 */
export function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visible.set(id, entry.boundingClientRect.top);
          } else {
            visible.delete(id);
          }
        }

        if (visible.size === 0) return;

        const [topMost] = [...visible.entries()].sort((a, b) => a[1] - b[1]);
        setActive(topMost[0]);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

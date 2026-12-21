import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Copies text and reports `copied` as true for `resetMs`, so a control can
 * confirm the action briefly before returning to its resting state. If the
 * clipboard is unavailable or permission is denied, `copied` stays false.
 */
export function useCopyToClipboard(resetMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return false;
      }
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), resetMs);
      return true;
    },
    [resetMs],
  );

  return { copied, copy };
}

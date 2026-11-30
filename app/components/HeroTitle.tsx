"use client";

import { useEffect, useState } from "react";

const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン#$%&@*+=<>/";

const RISE_STAGGER = 130; // ms between words sliding up
const RISE_START = 120; // ms before the first word starts
const SCRAMBLE_HOLD = 450; // ms after a word starts rising before it begins to resolve
const SCRAMBLE_DURATION = 950; // ms for the left-to-right resolve

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const isLetter = (char: string) => /[A-Za-z0-9]/.test(char);

const scrambleFrame = (target: string, progress: number) => {
  const resolved = Math.floor(progress * target.length);
  return target
    .split("")
    .map((char, i) => (i < resolved || !isLetter(char) ? char : randomGlyph()))
    .join("");
};

/**
 * Hero headline: words slide up one by one out of a line mask, and the words
 * at `scrambleIndices` scramble with Japanese characters / symbols before
 * resolving to the real text.
 */
export default function HeroTitle({
  text,
  scrambleIndices = [1, 3],
  className = "",
}: {
  text: string;
  scrambleIndices?: number[];
  className?: string;
}) {
  const words = text.split(" ");
  const [scrambled, setScrambled] = useState<Record<number, string>>({});

  useEffect(() => {
    const timers: number[] = [];
    const startedAt = performance.now();

    scrambleIndices.forEach((index) => {
      const target = words[index];
      if (!target) return;

      const resolveStart = RISE_START + index * RISE_STAGGER + SCRAMBLE_HOLD;

      const timer = window.setInterval(() => {
        const elapsed = performance.now() - startedAt;
        const progress = (elapsed - resolveStart) / SCRAMBLE_DURATION;

        if (progress >= 1) {
          window.clearInterval(timer);
          setScrambled((prev) => {
            const next = { ...prev };
            delete next[index];
            return next;
          });
          return;
        }

        setScrambled((prev) => ({
          ...prev,
          [index]: scrambleFrame(target, Math.max(progress, 0)),
        }));
      }, 50);
      timers.push(timer);
    });

    return () => timers.forEach((timer) => window.clearInterval(timer));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <h1 aria-label={text} className={className}>
      {words.map((word, index) => {
        const scrambling = scrambled[index];
        return (
          <span key={`${word}-${index}`} aria-hidden="true">
            <span className="word-mask">
              <span
                className="word-rise"
                style={{ animationDelay: `${RISE_START + index * RISE_STAGGER}ms` }}
              >
                <span className="relative inline-block">
                  <span className={scrambling ? "text-transparent" : undefined}>{word}</span>
                  {scrambling ? (
                    <span className="absolute left-0 top-0 whitespace-nowrap text-dark-primary">
                      {scrambling}
                    </span>
                  ) : null}
                </span>
              </span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </h1>
  );
}

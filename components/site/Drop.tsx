"use client";

import { useEffect, useRef } from "react";

export type DropLink = { label: string; href: string; cta: string; external?: boolean };

type DropProps = { links: DropLink[] };

type Piece = { kind: "link" | "olive" | "leaf"; tone: number; link?: DropLink };

const START_VISIBILITY = 0.4;
const PATTERN = [
  "link",
  "olive",
  "leaf",
  "olive",
  "link",
  "leaf",
  "olive",
  "leaf",
  "link",
  "olive",
  "leaf",
  "olive",
  "link",
  "leaf",
  "olive",
  "leaf",
  "link",
  "olive",
  "leaf",
  "olive",
] as const;

function buildPieces(links: DropLink[]): Piece[] {
  const counts = { link: 0, olive: 0, leaf: 0 };
  const pieces: Piece[] = [];
  PATTERN.forEach((kind) => {
    const count = counts[kind];
    counts[kind] += 1;
    if (kind === "link") {
      const link = links[count];
      if (link) pieces.push({ kind, tone: 1 + (count % 3), link });
      return;
    }
    pieces.push({ kind, tone: count % (kind === "olive" ? 2 : 3) });
  });
  return pieces;
}

export function Drop({ links }: DropProps) {
  const rootRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pieces = buildPieces(links);

  useEffect(() => {
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stop: (() => void) | undefined;
    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import("@/lib/playground").then(({ startPlayground }) => {
          if (!cancelled) stop = startPlayground(root, list);
        });
      },
      { threshold: START_VISIBILITY },
    );
    observer.observe(root);

    return () => {
      cancelled = true;
      observer.disconnect();
      stop?.();
    };
  }, []);

  return (
    <section className="s-drop" aria-label="Quick links" ref={rootRef}>
      <ul className="s-drop-list" ref={listRef}>
        {pieces.map((piece, index) =>
          piece.link ? (
            <li key={index} data-kind="link" data-tone={piece.tone}>
              <a
                href={piece.link.href}
                draggable={false}
                data-cta={piece.link.cta}
                data-cta-loc="drop"
                {...(piece.link.external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
              >
                {piece.link.label}
              </a>
            </li>
          ) : (
            <li key={index} data-kind={piece.kind} data-tone={piece.tone} aria-hidden="true" />
          ),
        )}
      </ul>
    </section>
  );
}

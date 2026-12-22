"use client";

import { useEffect, useRef } from "react";

export type DropLink = { label: string; href: string; cta: string; external?: boolean };

type DropProps = { links: DropLink[] };

type Piece = { kind: "link" | "olive" | "leaf"; tone: number; link?: DropLink; copy?: boolean };

const START_VISIBILITY = 0.4;
const TOTAL = 52;
const LINK_STEP = 4;
const LINK_COPIES = 25;

function buildPieces(links: DropLink[]): Piece[] {
  const pieces: Piece[] = [];
  let decor = 0;
  for (let index = 0; index < TOTAL; index += 1) {
    const slot = index / LINK_STEP;
    if (index % LINK_STEP === 0 && slot < links.length) {
      pieces.push({ kind: "link", tone: 1 + (slot % 3), link: links[slot] });
      continue;
    }
    const kind = decor % 2 === 0 ? "olive" : "leaf";
    pieces.push({ kind, tone: Math.floor(decor / 2) % (kind === "olive" ? 2 : 3) });
    decor += 1;
  }
  for (let copy = 0; copy < LINK_COPIES; copy += 1) {
    const slot = copy % links.length;
    pieces.push({ kind: "link", tone: 1 + (slot % 3), link: links[slot], copy: true });
  }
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
            <li
              key={index}
              data-kind="link"
              data-tone={piece.tone}
              {...(piece.copy ? { "data-copy": "", "aria-hidden": true } : {})}
            >
              <a
                href={piece.link.href}
                draggable={false}
                data-cta={piece.link.cta}
                data-cta-loc="drop"
                {...(piece.copy ? { tabIndex: -1 } : {})}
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

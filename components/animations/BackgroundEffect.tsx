'use client'
import React, { useEffect, useRef, useState } from "react";

const COLORS = ["#121212", "#101010"]; // color 1 (all rows), then color 2 (all rows)
const STRAPS_PER_VIEWPORT = 8; // straps per 100vh
const PERIOD = 0.8; // seconds for one color to sweep past
const STAGGER = 0.3; // seconds between rows (0 = perfectly synchronized)

const ROW_H_VH = 100 / STRAPS_PER_VIEWPORT; // 25vh per strap
const CAP_VH = ROW_H_VH / 2; // radius of the rounded end
const STRAP_W = `calc(100vw + ${CAP_VH}vh)`;

const css = `
@keyframes strap-slide {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .strap-track { animation: none !important; }
}
`;

function usePageMetrics(scope: "page" | "container") {
  const [metrics, setMetrics] = useState({ page: 0, viewport: 0 });
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target =
      scope === "container"
        ? layerRef.current?.parentElement
        : document.body;

    const update = () => {
      const viewport = window.innerHeight;
      const page =
        scope === "container"
          ? target?.clientHeight ?? 0
          : Math.max(document.body.offsetHeight, viewport);
      setMetrics((m) =>
        m.page === page && m.viewport === viewport ? m : { page, viewport }
      );
    };

    update();
    const ro = new ResizeObserver(update);
    if (target) ro.observe(target);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [scope]);

  return { ...metrics, layerRef };
}

function Group({ offset }: { offset: number }) {
  return (
    <div style={{ display: "flex", flexShrink: 0, height: "100%" }}>
      {COLORS.map((color, i) => (
        <div
          key={i}
          style={{
            position: "relative",
            zIndex: 100 - (offset + i),
            width: STRAP_W,
            height: "100%",
            marginRight: `-${CAP_VH}vh`,
            flexShrink: 0,
            background: color,
            borderRadius: "0 9999px 9999px 0",
          }}
        />
      ))}
    </div>
  );
}

export default function BackgroundEffect({
  scope = "page",
}: {
  scope?: "page" | "container";
}): React.JSX.Element {
  const { page, viewport, layerRef } = usePageMetrics(scope);

  // rows needed to cover the whole page at 4 straps per viewport height
  const rowHeightPx = viewport / STRAPS_PER_VIEWPORT;
  const rowCount = rowHeightPx > 0 ? Math.ceil(page / rowHeightPx) : 0;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      style={{
        position: "absolute", // scrolls with the page (not fixed)
        top: 0,
        left: 0,
        width: "100%",
        height: page,
        zIndex: -1,
        background: "#000",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <style>{css}</style>

      {Array.from({ length: rowCount }, (_, r) => (
        <div
          key={r}
          style={{ height: `${ROW_H_VH}vh`, overflow: "hidden" }}
        >
          <div
            className="strap-track"
            style={{
              display: "flex",
              width: "max-content",
              height: "100%",
              // stagger repeats every viewport so each screen looks identical
              animation: `strap-slide ${PERIOD * COLORS.length}s linear ${
                -(r % STRAPS_PER_VIEWPORT) * STAGGER
              }s infinite`,
              willChange: "transform",
            }}
          >
            <Group offset={0} />
            <Group offset={COLORS.length} />
          </div>
        </div>
      ))}
    </div>
  );
}
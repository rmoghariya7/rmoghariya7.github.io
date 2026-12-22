"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  name: string;
  /** Text the portrait is "written" in, repeated as often as needed. */
  code: string;
};

const COLUMNS = 56;
const LENS_RADIUS = 0.24; // share of the frame width

const lighten = (channel: number) => Math.min(255, Math.round(channel * 1.35 + 28));

/** A lens over the photo that redraws it in code. Click or tap to keep the whole view. */
export default function PortraitLens({ src, name, code }: Props) {
  const frameRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lens = useRef({ x: 0, y: 0, radius: 0, hover: false, locked: false });
  const redraw = useRef<() => void>(() => {});
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!frame || !canvas || !context) return;

    const photo = new window.Image();
    const art = document.createElement("canvas");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation = 0;

    // Draw the whole portrait as coloured characters once, then reveal parts of it.
    function paintArt() {
      const { width, height } = frame!.getBoundingClientRect();
      if (!width || !photo.naturalWidth) return;

      const scale = window.devicePixelRatio || 1;
      for (const layer of [canvas!, art]) {
        layer.width = Math.round(width * scale);
        layer.height = Math.round(height * scale);
      }

      const cellWidth = art.width / COLUMNS;
      const cellHeight = cellWidth * 1.25;
      const rows = Math.ceil(art.height / cellHeight);

      // One pixel per character, cropped the same way as object-fit: cover.
      const sample = document.createElement("canvas");
      sample.width = COLUMNS;
      sample.height = rows;
      const sampler = sample.getContext("2d")!;
      const cover = Math.max(art.width / photo.naturalWidth, art.height / photo.naturalHeight);
      const sourceWidth = art.width / cover;
      const sourceHeight = art.height / cover;
      sampler.drawImage(
        photo,
        (photo.naturalWidth - sourceWidth) / 2,
        (photo.naturalHeight - sourceHeight) / 2,
        sourceWidth,
        sourceHeight,
        0,
        0,
        COLUMNS,
        art.height / cellHeight, // the last row can be a partial one
      );
      const pixels = sampler.getImageData(0, 0, COLUMNS, rows).data;

      const pen = art.getContext("2d")!;
      pen.fillStyle = "#1b1b19";
      pen.fillRect(0, 0, art.width, art.height);
      pen.font = `700 ${cellWidth * 1.6}px ui-monospace, Consolas, monospace`;
      pen.textBaseline = "top";

      let next = 0;
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < COLUMNS; column++) {
          const i = (row * COLUMNS + column) * 4;
          const colour = `${pixels[i]}, ${pixels[i + 1]}, ${pixels[i + 2]}`;
          const x = column * cellWidth;
          const y = row * cellHeight;
          // A tinted cell keeps the face readable; brighter text sits on top of it.
          pen.fillStyle = `rgba(${colour}, 0.6)`;
          pen.fillRect(x, y, cellWidth + 1, cellHeight + 1);
          pen.fillStyle = `rgb(${lighten(pixels[i])}, ${lighten(pixels[i + 1])}, ${lighten(pixels[i + 2])})`;
          pen.fillText(code[next++ % code.length], x, y);
        }
      }
    }

    function draw() {
      const state = lens.current;
      const full = Math.hypot(canvas!.width, canvas!.height);
      const target = state.locked ? full : state.hover ? canvas!.width * LENS_RADIUS : 0;
      state.radius = calm.matches ? target : state.radius + (target - state.radius) * 0.18;
      if (Math.abs(target - state.radius) < 0.5) state.radius = target;

      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      if (state.radius > 0) {
        context!.save();
        context!.beginPath();
        context!.arc(state.x * canvas!.width, state.y * canvas!.height, state.radius, 0, Math.PI * 2);
        context!.clip();
        context!.drawImage(art, 0, 0);
        context!.lineWidth = 3 * (window.devicePixelRatio || 1);
        context!.strokeStyle = "#e08a5f";
        context!.stroke();
        context!.restore();
      }

      animation = state.radius === target ? 0 : requestAnimationFrame(draw);
    }

    redraw.current = () => {
      if (!animation) animation = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(() => {
      paintArt();
      redraw.current();
    });
    photo.onload = () => observer.observe(frame);
    photo.src = src;

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animation);
      photo.onload = null;
    };
  }, [src, code]);

  function moveTo(event: React.PointerEvent) {
    const box = event.currentTarget.getBoundingClientRect();
    lens.current.x = (event.clientX - box.left) / box.width;
    lens.current.y = (event.clientY - box.top) / box.height;
    lens.current.hover = true;
    redraw.current();
  }

  function leave() {
    lens.current.hover = false;
    redraw.current();
  }

  function toggle(event: React.MouseEvent) {
    // Keyboard presses have no pointer position, so open from the face.
    if (event.detail === 0) {
      lens.current.x = 0.5;
      lens.current.y = 0.4;
    }
    lens.current.locked = !locked;
    setLocked(!locked);
    redraw.current();
  }

  return (
    <figure className="portrait">
      <button
        ref={frameRef}
        type="button"
        className="portrait-frame"
        aria-pressed={locked}
        aria-label={`Show the portrait of ${name} as code`}
        onPointerMove={moveTo}
        onPointerDown={moveTo}
        onPointerLeave={leave}
        onPointerCancel={leave}
        onClick={toggle}
      >
        <Image
          src={src}
          alt={`Portrait of ${name}`}
          width={960}
          height={960}
          sizes="(max-width: 800px) 220px, 340px"
          preload
        />
        <canvas ref={canvasRef} aria-hidden="true" />
      </button>
      <figcaption>
        <span className="for-mouse">Move over the photo, click to keep the code.</span>
        <span className="for-touch">Tap the photo to see it in code.</span>
      </figcaption>
    </figure>
  );
}
